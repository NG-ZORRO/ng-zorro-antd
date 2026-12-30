/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import type { NzGraphEdge, NzGraphGroupNode, NzRankDirection } from '../interface';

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
}

function placePorts(group: NzGraphGroupNode, direction: NzRankDirection, parents: ParentEdges): ParentEdges {
  const horizontal = direction === 'LR' || direction === 'RL';
  const sign = direction === 'LR' || direction === 'TB' ? 1 : -1;
  const axis = horizontal ? 'x' : 'y';
  const cross = horizontal ? 'y' : 'x';
  const nodes = new Map<string, { node: NzGraphGroupNode['nodes'][number]; incoming: Port[]; outgoing: Port[] }>();
  const inner: ParentEdges = new Map();
  const links: Array<{ edge: NzGraphEdge; start: Point; end: Point }> = [];
  for (const node of group.nodes) {
    if (node.type !== 2) {
      nodes.set(String(node.name), { node, incoming: [], outgoing: [] });
    }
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
    from?.outgoing.push({ point: start, order: to?.node[cross] ?? end[cross] });
    to?.incoming.push({ point: end, order: from?.node[cross] ?? start[cross] });
    links.push({ edge, start, end });
  }

  // Use the same order on both sides of a group boundary to avoid crossing adjacent edges.
  for (const { node, incoming, outgoing } of nodes.values()) {
    const label = horizontal && node.expanded ? node.labelHeight : 0;
    const span = (horizontal ? node.height : node.width) - label;
    const radius = (horizontal ? node.width : node.height) / 2;
    for (const ports of [incoming, outgoing]) {
      if (!ports.length) {
        continue;
      }
      const step = Math.min(16, Math.max(0, span - 6) / ports.length);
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
  return inner;
}

export function avoidNodes(
  group: NzGraphGroupNode,
  direction: NzRankDirection = 'LR',
  parents: ParentEdges = new Map()
): void {
  const inner = placePorts(group, direction, parents);
  // Bridge nodes are invisible junctions. Each expanded group has its own coordinate system.
  const nodes = group.nodes.filter(node => node.type !== 2);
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

  const clearance = 8;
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
      avoidNodes(node as NzGraphGroupNode, direction, inner);
    }
  }
}
