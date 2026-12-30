/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import type { NzGraphGroupNode } from '../interface';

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

export function avoidNodes(group: NzGraphGroupNode): void {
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
      avoidNodes(node as NzGraphGroupNode);
    }
  }
}
