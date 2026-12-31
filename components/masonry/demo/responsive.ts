/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { ChangeDetectionStrategy, Component } from '@angular/core';

import { NzCardComponent } from 'ng-zorro-antd/card';
import { NzMasonryComponent, NzMasonryItemDirective } from 'ng-zorro-antd/masonry';

@Component({
  selector: 'nz-demo-masonry-responsive',
  imports: [NzCardComponent, NzMasonryComponent, NzMasonryItemDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nz-masonry
      [nzColumns]="{ xs: 1, sm: 2, md: 3, lg: 4 }"
      [nzGutter]="{ xs: 8, sm: 12, md: 16 }"
      [nzItems]="items"
      [nzItemRender]="card.templateRef"
    />
    <ng-template #card="nzMasonryItem" [nzMasonryItem]="items" let-height="data" let-index="index">
      <nz-card nzSize="small" [style.height.px]="height">{{ index + 1 }}</nz-card>
    </ng-template>
  `
})
export class NzDemoMasonryResponsiveComponent {
  readonly items = [120, 55, 85, 160, 95, 140, 75, 110, 65, 130, 90, 145, 55, 100, 80].map((data, key) => ({
    key,
    data
  }));
}
