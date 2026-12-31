/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { ChangeDetectionStrategy, Component, computed, viewChild } from '@angular/core';

import { NzCardComponent } from 'ng-zorro-antd/card';
import { NzMasonryComponent, NzMasonryItem, NzMasonryItemDirective } from 'ng-zorro-antd/masonry';

@Component({
  selector: 'nz-demo-masonry-basic',
  imports: [NzCardComponent, NzMasonryComponent, NzMasonryItemDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nz-masonry [nzColumns]="4" [nzGutter]="16" [nzItems]="items()" [nzItemRender]="card.templateRef" />

    <ng-template #card="nzMasonryItem" [nzMasonryItem]="items()" let-height="data" let-index="index">
      <nz-card nzSize="small" [style.height.px]="height">{{ index + 1 }}</nz-card>
    </ng-template>

    <ng-template #featured="nzMasonryItem" [nzMasonryItem]="items()" let-index="index">
      <nz-card nzSize="small" [style.min-height.px]="110">
        <strong>★ {{ index + 1 }}</strong>
      </nz-card>
    </ng-template>
  `
})
export class NzDemoMasonryBasicComponent {
  private readonly featured = viewChild<NzMasonryItemDirective<number>>('featured');
  readonly items = computed<ReadonlyArray<NzMasonryItem<number>>>(() =>
    [150, 50, 90, 70, 110, 150, 130, 80, 50, 90, 100, 150, 60, 50, 80].map((height, key) => ({
      key,
      data: height,
      content: key === 4 ? this.featured()?.templateRef : undefined
    }))
  );
}
