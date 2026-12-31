/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { ChangeDetectionStrategy, Component } from '@angular/core';

import { NzCardComponent } from 'ng-zorro-antd/card';
import {
  NzMasonryComponent,
  NzMasonryItemDirective,
  NzMasonrySemanticClassNames,
  NzMasonrySemanticStyles
} from 'ng-zorro-antd/masonry';

@Component({
  selector: 'nz-demo-masonry-style-class',
  imports: [NzCardComponent, NzMasonryComponent, NzMasonryItemDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nz-masonry
      [nzColumns]="4"
      [nzGutter]="16"
      [nzItems]="items"
      [nzItemRender]="card.templateRef"
      [nzClassNames]="classNames"
      [nzStyles]="styles"
    />
    <nz-masonry
      [nzColumns]="{ xs: 2, md: 3 }"
      [nzGutter]="12"
      [nzItems]="items"
      [nzItemRender]="card.templateRef"
      [nzClassNames]="classNames"
      [nzStyles]="responsiveStyles"
    />

    <ng-template #card="nzMasonryItem" [nzMasonryItem]="items" let-height="data" let-index="index">
      <nz-card nzSize="small" [style.height.px]="height">{{ index + 1 }}</nz-card>
    </ng-template>
  `,
  styles: `
    :host {
      display: grid;
      gap: 24px;
    }
  `
})
export class NzDemoMasonryStyleClassComponent {
  readonly items = [120, 80, 100, 60, 140, 90].map((data, key) => ({ key, data }));
  readonly classNames: NzMasonrySemanticClassNames<number> = {
    root: 'masonry-example-root',
    item: 'masonry-example-item'
  };
  readonly styles: NzMasonrySemanticStyles<number> = {
    root: { outline: '1px solid #8c8c8c', 'border-radius': '8px' },
    item: { 'border-radius': '8px', overflow: 'hidden' }
  };
  readonly responsiveStyles: NzMasonrySemanticStyles<number> = ({ props }) => ({
    root: { outline: `2px solid ${props.columns > 2 ? '#1677ff' : '#389e0d'}`, 'border-radius': '12px' },
    item: { 'border-radius': '12px', overflow: 'hidden' }
  });
}
