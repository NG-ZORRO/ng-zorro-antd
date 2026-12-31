/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import type { NzGraphEdge, NzGraphGroupNode, NzRankDirection } from '../interface';
import { getNodeCenterX } from './utils';

const clearance = 8;

interface Point {
  x: number;
  y: number;
}

function distance(a: Point, b: Point): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

// A* over visible corners. Keep both endpoints fixed so adjoining edges still meet across groups.
function detour(
  start: Point,
  end: Point,
  corners: Point[],
  blocked: (a: Point, b: Point) => boolean
): Point[] | undefined {
  const pending = new Map([[start, 0]]);
  const costs = new Map([[start, 0]]);
  const previous = new Map<Point, Point>();
  while (pending.size) {
    let current = start;
    let min = Infinity;
    for (const [point, estimate] of pending) {
      if (estimate < min) {
        min = estimate;
        current = point;
      }
    }
    if (!blocked(current, end)) {
      const path = [end];
      for (let point: Point | undefined = current; point; point = previous.get(point)) {
        path.push(point);
      }
      return path.reverse();
    }
    pending.delete(current);
    for (const corner of corners) {
      const cost = costs.get(current)! + distance(current, corner);
      if (cost < (costs.get(corner) ?? Infinity) && !blocked(current, corner)) {
        previous.set(corner, current);
        costs.set(corner, cost);
        pending.set(corner, cost + distance(corner, end));
      }
    }
  }
  return undefined;
}

type ParentEdges = Map<NzGraphEdge['baseEdgeList'][number], NzGraphEdge>;

interface Port {
  point: Point;
  order: number;
  edge: NzGraphEdge;
}

// Project the intervening columns onto the cross axis and use the closest free gap.
function freeLane(group: NzGraphGroupNode, axis: 'x' | 'y', start: number, end: number, preferred: number): number {
  const cross = axis === 'x' ? 'y' : 'x';
  const length = axis === 'x' ? 'width' : 'height';
  const breadth = axis === 'x' ? 'height' : 'width';
  const spans = group.nodes
    .filter(n => n[axis] + n[length] / 2 > Math.min(start, end) && n[axis] - n[length] / 2 < Math.max(start, end))
    .map(n => [n[cross] - n[breadth] / 2 - clearance, n[cross] + n[breadth] / 2 + clearance])
    .sort(([a], [b]) => a - b);
  let low = -Infinity;
  let high = -Infinity;
  for (const [a, b] of spans) {
    if (a > high) {
      if (high >= preferred) {
        break;
      }
      low = a;
    }
    high = Math.max(high, b);
  }
  return preferred > low && preferred < high ? (preferred - low < high - preferred ? low : high) : preferred;
}

function placePorts(
  group: NzGraphGroupNode,
  direction: NzRankDirection,
  parents: ParentEdges,
  compact: boolean
): ParentEdges {
  const horizontal = direction === 'LR' || direction === 'RL';
  const sign = direction === 'LR' || direction === 'TB' ? 1 : -1;
  const axis = horizontal ? 'x' : 'y';
  const cross = horizontal ? 'y' : 'x';
  const nodes = new Map<string, { node: NzGraphGroupNode['nodes'][number]; incoming: Port[]; outgoing: Port[] }>();
  const inner: ParentEdges = new Map();
  const links: Array<{ edge: NzGraphEdge; start: Point; end: Point }> = [];
  for (const node of group.nodes) {
    nodes.set(String(node.name), { node, incoming: [], outgoing: [] });
  }

  for (const edge of group.edges) {
    const from = nodes.get(String(edge.v));
    const to = nodes.get(String(edge.w));
    for (const base of edge.baseEdgeList) {
      inner.set(base, edge);
    }
    // Leave loops and back edges on the side chosen by the layout.
    if (from && to && sign * (to.node[axis] - from.node[axis]) <= 0) {
      continue;
    }
    const start = { ...edge.points[0] };
    const end = { ...edge.points[edge.points.length - 1] };
    if (!from || !to) {
      // Dagre shares base edges across levels. Translate the parent's port into this group's coordinates.
      const parent = parents.get(edge.baseEdgeList[0]);
      if (!parent) {
        continue;
      }
      const port = from ? parent.points[0] : parent.points[parent.points.length - 1];
      const bridge = from ? end : start;
      bridge.x = port.x - group.x + group.coreBox.width / 2;
      bridge.y = port.y - group.y + group.height / 2 - group.paddingTop - group.labelHeight;
    }
    from?.outgoing.push({ edge, point: start, order: to?.node[cross] ?? end[cross] });
    to?.incoming.push({ edge, point: end, order: from?.node[cross] ?? start[cross] });
    links.push({ edge, start, end });
  }

  const bundles: Array<{ ports: Port[]; incoming: boolean }> = [];
  // Use the same order on both sides of a group boundary to avoid crossing adjacent edges.
  for (const { node, incoming, outgoing } of nodes.values()) {
    const label = horizontal && node.expanded ? node.labelHeight : 0;
    const span = (horizontal ? node.height : node.width) - label;
    const radius = (horizontal ? node.width : node.height) / 2;
    for (const ports of [incoming, outgoing]) {
      if (!ports.length) {
        continue;
      }
      // Prefer fan-in when a link could join bundles at both ends.
      const share =
        compact &&
        ports.length >= 3 &&
        ports.every(
          ({ edge }) => !edge.label && (ports === incoming || (nodes.get(String(edge.w))?.incoming.length ?? 0) < 3)
        );
      if (share) {
        bundles.push({ ports, incoming: ports === incoming });
      }
      const step = share ? 0 : Math.min(16, Math.max(0, span - 6) / ports.length);
      ports
        .sort((a, b) => a.order - b.order)
        .forEach(({ point }, i) => {
          point[axis] = node[axis] + (ports === outgoing ? sign : -sign) * radius;
          point[cross] = node[cross] + label / 2 + (i - (ports.length - 1) / 2) * step;
        });
    }
  }
  for (const { edge, start, end } of links) {
    // Keep the arrow perpendicular to the node without folding back in a narrow gap.
    const gap = end[axis] - start[axis];
    const stub = Math.sign(gap) * Math.min(10, Math.abs(gap) / 4);
    edge.points =
      Math.abs(start[cross] - end[cross]) <= 1
        ? [start, end]
        : [start, { ...start, [axis]: start[axis] + stub }, { ...end, [axis]: end[axis] - stub }, end];
  }
  // Work from the branches towards the common port, reversing fan-out paths at the end.
  bundles.sort((a, b) => a.ports[0].point[cross] - b.ports[0].point[cross]);
  for (const [index, { ports, incoming }] of bundles.entries()) {
    const flow = incoming ? sign : -sign;
    const hub = ports[0].point;
    const branches = ports.map(({ edge }) => edge.points[incoming ? 0 : edge.points.length - 1]);
    const nearest = flow * Math.max(...branches.map(p => flow * p[axis]));
    const gap = flow * (hub[axis] - nearest);
    if (gap <= 0) {
      continue;
    }
    const offset = (flow * Math.min(gap, 50) * (index + 1)) / (bundles.length + 1);
    const lanes = new Map<number, number>();
    const trunk = nearest + offset;
    for (const [i, { edge, point }] of ports.entries()) {
      const branch = branches[i];
      const turn = branch[axis] + offset;
      const points = [branch, { ...branch, [axis]: turn }];
      if (turn !== trunk) {
        let lane = lanes.get(turn);
        if (lane === undefined) {
          lane = freeLane(group, axis, turn, trunk, hub[cross]);
          lanes.set(turn, lane);
        }
        points.push({ ...branch, [axis]: turn, [cross]: lane }, { ...branch, [axis]: trunk, [cross]: lane });
      }
      points.push({ ...point, [axis]: trunk }, point);
      edge.points = incoming ? points : points.reverse();
    }
  }
  return inner;
}

export function avoidNodes(
  group: NzGraphGroupNode,
  direction: NzRankDirection = 'LR',
  compact = false,
  parents: ParentEdges = new Map()
): void {
  // Route against visible shapes without moving the layout nodes used by the renderer.
  const nodes = group.nodes
    .filter(node => node.type !== 2)
    .map(node => {
      const x = getNodeCenterX(node);
      return x === node.x ? node : { ...node, x };
    });
  const inner = placePorts({ ...group, nodes }, direction, parents, compact);
  const boxes = nodes.map(node => ({ x: node.x, y: node.y, w: node.width / 2, h: node.height / 2 }));
  const blocked = (a: Point, b: Point): boolean => {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    // Separating axes of a segment and a rectangle: x, y and the segment normal.
    // Allow contact at the boundary, including rounding errors in layout coordinates.
    const epsilon = 1e-6;
    return boxes.some(
      ({ x, y, w, h }) =>
        Math.abs(a.x + b.x - 2 * x) < 2 * w + Math.abs(dx) - epsilon &&
        Math.abs(a.y + b.y - 2 * y) < 2 * h + Math.abs(dy) - epsilon &&
        Math.abs((a.x - x) * dy - (a.y - y) * dx) < w * Math.abs(dy) + h * Math.abs(dx) - epsilon
    );
  };

  let corners: Point[] | undefined;
  for (const edge of group.edges) {
    const { points } = edge;
    if (edge.v === edge.w || !points.some((point, i) => i > 0 && blocked(points[i - 1], point))) {
      continue;
    }
    corners ??= boxes.flatMap(({ x, y, w, h }) =>
      [-1, 1].flatMap(i => [-1, 1].map(j => ({ x: x + i * (w + clearance), y: y + j * (h + clearance) })))
    );
    edge.points = detour(points[0], points[points.length - 1], corners, blocked) ?? points;
  }
  for (const node of nodes) {
    if (node.expanded) {
      avoidNodes(node as NzGraphGroupNode, direction, compact, inner);
    }
  }
}
