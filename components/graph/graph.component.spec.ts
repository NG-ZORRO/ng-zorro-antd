/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { TestBed } from '@angular/core/testing';

import { NzGraphComponent } from './graph.component';

describe('graph layout', () => {
  it('should pack and route in the direction passed to drawGraph', async () => {
    const fixture = TestBed.createComponent(NzGraphComponent);
    fixture.nativeElement.style.cssText = 'display: block; width: 300px; height: 300px';
    fixture.componentRef.setInput('nzGraphLayoutConfig', { layout: { compact: true } });
    await fixture.whenStable();

    const graph = fixture.componentInstance;
    const nodes = Array.from({ length: 9 }, (_, i) => ({ id: String(i) }));
    const edges = nodes.slice(1).map(({ id }) => ({ v: id, w: '0' }));
    await graph.drawGraph({ nodes, edges }, { rankDirection: 'TB' });

    const [target, ...sources] = graph.renderInfo.nodes;
    expect(new Set(sources.map(node => node.y)).size).toBeGreaterThan(1);
    expect(graph.renderInfo.edges).toHaveLength(edges.length);
    for (const edge of graph.renderInfo.edges) {
      expect(edge.points.at(-1)).toEqual({ x: target.x, y: target.y - target.height / 2 });
    }
  });
});
