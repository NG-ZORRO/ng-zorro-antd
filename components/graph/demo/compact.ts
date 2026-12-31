import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { NzGraphData, NzGraphLayoutConfig, NzGraphModule } from 'ng-zorro-antd/graph';
import { NzRadioModule } from 'ng-zorro-antd/radio';

@Component({
  selector: 'nz-demo-graph-compact',
  imports: [FormsModule, NzGraphModule, NzRadioModule],
  template: `
    <nz-radio-group [(ngModel)]="mode" nzName="graph-layout">
      <label nz-radio-button nzValue="default">Default</label>
      <label nz-radio-button nzValue="avoid">Avoid nodes</label>
      <label nz-radio-button nzValue="compact">Compact</label>
    </nz-radio-group>
    <nz-graph [nzGraphData]="graph" [nzGraphLayoutConfig]="config()" (nzGraphRendered)="$event.fitCenter()" />
  `,
  styles: `
    nz-graph {
      height: 480px;
    }
  `
})
export class NzDemoGraphCompactComponent {
  readonly mode = signal('compact');
  readonly config = computed<NzGraphLayoutConfig>(() => ({
    defaultEdge: { type: 'line', avoidNodes: this.mode() === 'avoid' },
    layout: { compact: this.mode() === 'compact' }
  }));

  private readonly judges = Array.from({ length: 12 }, (_, i) => `Judge ${i + 1}`);
  readonly graph = new NzGraphData({
    nodes: [...this.judges, 'Average', 'Ranking'].map(id => ({ id, width: 115, height: 36 })),
    edges: [...this.judges.map(v => ({ v, w: 'Average' })), { v: 'Average', w: 'Ranking' }],
    compound: { Finals: [...this.judges, 'Scoring', 'Ranking'], Scoring: ['Average'] }
  });

  constructor() {
    this.graph.expandAll();
  }
}
