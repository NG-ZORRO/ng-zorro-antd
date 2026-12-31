/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import type { NzGraphEdge, NzGraphGroupNode, NzGraphNode } from '../interface';
import { avoidNodes } from './avoid-nodes';

function node(x: number, y: number): NzGraphNode {
  return { type: 1, x, y, width: 40, height: 40, coreBox: { width: 40 } } as NzGraphNode;
}

function group(nodes: Array<NzGraphNode | NzGraphGroupNode>, edges: NzGraphEdge[]): NzGraphGroupNode {
  return { ...node(100, 0), type: 0, expanded: true, nodes, edges } as NzGraphGroupNode;
}

function edge(y: number, v = 'a', w = 'b'): NzGraphEdge {
  return {
    id: `${v}-${w}`,
    v,
    w,
    weight: 1,
    adjoiningEdge: null,
    baseEdgeList: [{ v, w }],
    points: [
      { x: 20, y },
      { x: 180, y }
    ]
  };
}

describe('graph edge routing', () => {
  it('should place ports and detour around the rendered bounds of a widened node', () => {
    const wide = { ...node(100, 0), name: 'a', width: 80 };
    const outgoing = edge(0);
    const crossing = edge(0, 'c', 'd');
    crossing.points = [
      { x: 50, y: -80 },
      { x: 50, y: 80 }
    ];

    avoidNodes(group([wide, { ...node(200, 0), name: 'b' }], [outgoing, crossing]));

    // The rendered rectangle spans x = 40 to 120, while the layout box spans 60 to 140.
    expect(wide.x).toBe(100);
    expect(outgoing.points[0].x).toBe(120);
    expect(crossing.points.some(point => point.x < 40)).toBe(true);
  });

  it('should order output ports by target position regardless of input order', () => {
    const source = { ...node(0, 0), name: 1 };
    const top = { ...node(100, -50), name: 'top' };
    const bottom = { ...node(100, 50), name: 'bottom' };
    const upper = edge(0, '1', 'top');
    const lower = edge(0, '1', 'bottom');
    avoidNodes(group([source, top, bottom], [lower, upper]));
    expect(upper.points[0].y).toBeLessThan(lower.points[0].y);
    expect(upper.points.map(point => point.x)).toEqual([20, 30, 70, 80]);
    expect(upper.points.at(-1)).toEqual({ x: 80, y: -50 });
  });

  it('should connect a nested edge to the same port as its parent without turning back', () => {
    const link = edge(0, 'child', 'target');
    const bridge = edge(0, 'leaf', 'out');
    bridge.baseEdgeList = link.baseEdgeList;
    const child = group([{ ...node(30, 20), name: 'leaf' }], [bridge]);
    Object.assign(child, {
      name: 'child',
      width: 100,
      coreBox: { width: 100 },
      height: 80,
      paddingTop: 10,
      labelHeight: 20
    });
    avoidNodes(group([child, { ...node(200, -60), name: 'target' }], [link]));
    expect(link.points[0]).toEqual({ x: 150, y: 10 });
    expect(bridge.points).toEqual([
      { x: 50, y: 20 },
      { x: 100, y: 20 }
    ]);
  });

  it('should use the bottom input port for a bottom-to-top layout', () => {
    const link = edge(0);
    avoidNodes(
      group(
        [
          { ...node(0, 100), name: 'a' },
          { ...node(0, 0), name: 'b' }
        ],
        [link]
      ),
      'BT'
    );
    expect(link.points).toEqual([
      { x: 0, y: 80 },
      { x: 0, y: 20 }
    ]);
  });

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
