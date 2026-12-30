/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import type { NzGraphGroupNode, NzLayoutSetting, NzRankDirection } from '../interface';

// Work in flow/cross coordinates so all four directions use the same packing.
export function compactLayout(
  root: NzGraphGroupNode,
  direction: NzRankDirection,
  viewport: { width: number; height: number },
  { nodeSep, rankSep }: NzLayoutSetting['graph']['meta']
): void {
  const horizontal = direction === 'LR' || direction === 'RL';
  const reverse = direction === 'RL' || direction === 'BT';
  const axis = horizontal ? 'x' : 'y';
  const cross = horizontal ? 'y' : 'x';
  const length = horizontal ? 'width' : 'height';
  const breadth = horizontal ? 'height' : 'width';
  if (!viewport.width || !viewport.height) {
    return;
  }

  const aspect = viewport[length] / viewport[breadth];

  const bridged = new Map<NzGraphGroupNode, NzGraphGroupNode['nodes']>();

  function pack(group: NzGraphGroupNode): boolean {
    const nodes = group.nodes.filter(node => node.type !== 2);
    const positions = new Map(nodes.map(node => [String(node.name), node[axis]]));
    // Back edges and loops keep Dagre's original waypoints, so don't move their endpoints.
    for (const edge of group.edges) {
      const a = positions.get(String(edge.v));
      const b = positions.get(String(edge.w));
      if (a !== undefined && b !== undefined && (reverse ? a <= b : a >= b)) {
        return false;
      }
    }

    // Dagre centers siblings of the same rank on the flow axis.
    const ranks = new Map<number, typeof nodes>();
    let resized = false;
    for (const node of nodes.sort((a, b) => a[axis] - b[axis] || a[cross] - b[cross])) {
      if (node.expanded && pack(node as NzGraphGroupNode)) {
        resized = true;
      }
      const rank = ranks.get(node[axis]) ?? [];
      rank.push(node);
      ranks.set(node[axis], rank);
    }
    const largest = Math.max(...Array.from(ranks.values(), rank => rank.length));
    if (nodes.length && nodes.length < group.nodes.length) {
      bridged.set(group, nodes);
    }
    if (!resized && largest < 3) {
      return false;
    }

    function arrange(limit: number): {
      columns: Array<{ items: typeof nodes; center: number; height: number }>;
      span: number;
      depth: number;
      cost: number;
    } {
      const columns = [];
      let span = 0;
      let depth = 0;
      for (const rank of ranks.values()) {
        const count = Math.ceil(rank.length / limit);
        const rows = Math.ceil(rank.length / count);
        for (let i = 0; i < rank.length; i += rows) {
          const items = rank.slice(i, i + rows);
          const width = Math.max(...items.map(node => node[length]));
          const height = items.reduce((sum, node) => sum + node[breadth] + nodeSep, -nodeSep);
          columns.push({ items, center: span + width / 2, height });
          depth = Math.max(depth, height);
          span += width + rankSep;
        }
      }
      span -= rankSep;
      return { columns, span, depth, cost: Math.max(span, depth * aspect) };
    }

    // Try balanced columns, preferring fewer of them on equal fit.
    const single = arrange(largest);
    let best = single;
    let limit = largest;
    for (let count = 2; limit > 1; count++) {
      const rows = Math.ceil(largest / count);
      if (rows !== limit) {
        limit = rows;
        const next = arrange(rows);
        if (next.cost < best.cost) {
          best = next;
        }
      }
    }
    if (!resized && best === single) {
      return false;
    }
    for (const { items, center, height } of best.columns) {
      let offset = (best.depth - height) / 2;
      for (const node of items) {
        node[axis] = center;
        node[cross] = offset + node[breadth] / 2;
        offset += node[breadth] + nodeSep;
      }
    }
    group.coreBox[length] = best.span;
    group.coreBox[breadth] = best.depth;
    group.coreBox.height += group.labelHeight;
    group.width = group.coreBox.width + group.paddingLeft + group.paddingRight;
    group.height = group.coreBox.height + group.paddingTop + group.paddingBottom;
    return true;
  }
  pack(root);

  // Dagre reserves space for separate bridge ports. Trim after packing so sibling centers stay put.
  for (const [group, nodes] of bridged) {
    const start = Math.min(...nodes.map(node => node[cross] - node[breadth] / 2));
    const end = Math.max(...nodes.map(node => node[cross] + node[breadth] / 2));
    const excess = group.coreBox[breadth] - (horizontal ? group.labelHeight : 0) - (end - start);
    if (excess > 0) {
      group.coreBox[breadth] -= excess;
      group[breadth] -= excess;
      for (const node of nodes) {
        node[cross] -= start;
      }
    }
  }
}
