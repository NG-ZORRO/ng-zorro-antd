/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { buildGraph } from 'dagre-compound';

import type { NzGraphGroupNode, NzRankDirection } from '../interface';
import { avoidNodes } from './avoid-nodes';
import { compactLayout } from './compact-layout';

const spacing = { nodeSep: 20, rankSep: 50, edgeSep: 5 };

function graph(rankDirection: NzRankDirection, fanOut = false): NzGraphGroupNode {
  const nodes = Array.from({ length: 9 }, (_, i) => ({ id: String(i), width: 60, height: 40 }));
  const edges = nodes.slice(1).map(({ id }) => (fanOut ? { v: '0', w: id } : { v: id, w: '0' }));
  return buildGraph(
    { nodes, edges, compound: { group: nodes.map(n => n.id) } },
    { rankDirection, expanded: ['group'] }
  ) as NzGraphGroupNode;
}

describe('compact graph layout', () => {
  for (const direction of ['LR', 'RL', 'TB', 'BT'] as const) {
    it(`should reclaim bridge space without clipping a nested node in ${direction}`, () => {
      const nodes = Array.from({ length: 9 }, (_, i) => ({ id: String(i), width: 60, height: 40 }));
      const edges = nodes.slice(1).map(({ id }) => ({ v: id, w: '0' }));
      const root = buildGraph(
        { nodes, edges, compound: { target: ['0'] } },
        { rankDirection: direction, expanded: ['target'] }
      ) as NzGraphGroupNode;
      const target = root.nodes.find(n => n.name === 'target') as NzGraphGroupNode;
      const leaf = target.nodes.find(n => n.name === '0')!;
      compactLayout(root, direction, { width: 600, height: 400 }, spacing);
      avoidNodes(root, direction, true);
      if (direction === 'LR' || direction === 'RL') {
        expect(target.height).toBe(leaf.height + target.labelHeight + target.paddingTop + target.paddingBottom);
        expect(leaf.y).toBe(leaf.height / 2);
      } else {
        expect(target.width).toBe(leaf.width + target.paddingLeft + target.paddingRight);
        expect(leaf.x).toBe(leaf.width / 2);
      }
      expect(target.edges).toHaveLength(edges.length);
    });

    it(`should wrap siblings within their parent and route to the common input in ${direction}`, () => {
      const root = graph(direction);
      const group = root.nodes[0] as NzGraphGroupNode;
      const axis = direction === 'LR' || direction === 'RL' ? 'x' : 'y';
      const sign = direction === 'LR' || direction === 'TB' ? 1 : -1;
      const target = group.nodes[0];
      const sources = group.nodes.slice(1);
      compactLayout(root, direction, { width: 300, height: 300 }, spacing);
      expect(new Set(sources.map(node => node[axis])).size).toBeGreaterThan(1);
      expect(group.width).toBe(root.coreBox.width);
      expect(group.height + root.labelHeight).toBe(root.coreBox.height);
      for (const node of sources) {
        expect(sign * (target[axis] - node[axis])).toBeGreaterThan(0);
        expect(node.x + node.width / 2).toBeLessThanOrEqual(group.coreBox.width);
        expect(node.y + node.height / 2).toBeLessThanOrEqual(group.coreBox.height - group.labelHeight);
      }
      avoidNodes(root, direction, true);
      expect(group.edges).toHaveLength(sources.length);
      for (const edge of group.edges) {
        expect(edge.points.slice(-2)).toEqual(group.edges[0].points.slice(-2));
      }
    });
  }

  it('should keep one column on a narrow canvas and share the start of fan-out paths', () => {
    const root = graph('LR', true);
    const group = root.nodes[0] as NzGraphGroupNode;
    const positions = group.nodes.map(node => node.x);
    compactLayout(root, 'LR', { width: 100, height: 900 }, spacing);
    expect(group.nodes.map(node => node.x)).toEqual(positions);
    avoidNodes(root, 'LR', true);
    for (const edge of group.edges) {
      expect(edge.points.slice(0, 2)).toEqual(group.edges[0].points.slice(0, 2));
    }
  });

  it('should preserve separate ports for labeled edges and when compact mode is off', () => {
    for (const compact of [true, false]) {
      const root = graph('LR');
      const group = root.nodes[0] as NzGraphGroupNode;
      if (compact) {
        group.edges[0].label = 'input';
      }
      avoidNodes(root, 'LR', compact);
      expect(new Set(group.edges.map(edge => edge.points.at(-1)!.y)).size).toBe(group.edges.length);
    }
  });

  it('should leave the original layout in place for a rank with a back edge', () => {
    const root = graph('LR');
    const group = root.nodes[0] as NzGraphGroupNode;
    const positions = group.nodes.map(node => [node.x, node.y]);
    group.edges.push({ ...group.edges[0], v: '0', w: '1' });
    compactLayout(root, 'LR', { width: 600, height: 400 }, spacing);
    expect(group.nodes.map(node => [node.x, node.y])).toEqual(positions);
  });
});
