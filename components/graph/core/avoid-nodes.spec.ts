/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import type { NzGraphEdge, NzGraphGroupNode, NzGraphNode } from '../interface';
import { avoidNodes } from './avoid-nodes';

function node(x: number, y: number): NzGraphNode {
  return { type: 1, x, y, width: 40, height: 40 } as NzGraphNode;
}

function group(nodes: Array<NzGraphNode | NzGraphGroupNode>, edges: NzGraphEdge[]): NzGraphGroupNode {
  return { ...node(100, 0), type: 0, expanded: true, nodes, edges } as NzGraphGroupNode;
}

function edge(y: number): NzGraphEdge {
  return {
    v: 'a',
    w: 'b',
    points: [
      { x: 20, y },
      { x: 180, y }
    ]
  } as NzGraphEdge;
}

describe('graph edge routing', () => {
  it('should route around a node and keep both endpoints on their original nodes', () => {
    const link = edge(0);
    const [start, end] = link.points;
    avoidNodes(group([node(0, 0), node(100, 0), node(200, 0)], [link]));
    expect(link.points).toEqual([start, { x: 72, y: -28 }, { x: 128, y: -28 }, end]);
  });

  it('should route around groups and their children in separate coordinate systems', () => {
    const inner = edge(0);
    const outer = edge(0);
    const child = group([node(100, 0)], [inner]);
    child.x = 60;
    avoidNodes(group([child], [outer]));
    expect(outer.points[1].x).toBe(32);
    expect(inner.points[1].x).toBe(72);
  });

  it('should keep clear paths, boundary contacts and bridge crossings unchanged', () => {
    const link = edge(20);
    const points = link.points;
    const bridge = node(50, 20);
    bridge.type = 2;
    avoidNodes(group([node(100, 0), bridge], [link]));
    expect(link.points).toBe(points);
  });

  it('should keep the original points when an endpoint is inside an obstacle', () => {
    const link = edge(0);
    const points = link.points;
    avoidNodes(group([node(20, 0)], [link]));
    expect(link.points).toBe(points);
  });
});
