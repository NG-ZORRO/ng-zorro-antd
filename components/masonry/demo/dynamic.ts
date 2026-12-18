/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { ChangeDetectionStrategy, Component, ElementRef, signal, viewChild } from '@angular/core';

import { NzButtonComponent } from 'ng-zorro-antd/button';
import { NzCardComponent } from 'ng-zorro-antd/card';
import {
  NzMasonryComponent,
  NzMasonryItem,
  NzMasonryItemDirective,
  NzMasonryKey,
  NzMasonryLayoutItem
} from 'ng-zorro-antd/masonry';

@Component({
  selector: 'nz-demo-masonry-dynamic',
  imports: [NzButtonComponent, NzCardComponent, NzMasonryComponent, NzMasonryItemDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nz-masonry
      [nzColumns]="4"
      [nzGutter]="16"
      [nzItems]="items()"
      [nzItemRender]="card.templateRef"
      (nzLayoutChange)="saveColumns($event)"
    />
    <button #addButton nz-button nzBlock type="button" (click)="addItem()">{{ addLabel }}</button>

    <ng-template #card="nzMasonryItem" [nzMasonryItem]="items()" let-item>
      <nz-card nzSize="small" [style.height.px]="item.data">
        <span>{{ item.key }}</span>
        <button
          nz-button
          nzSize="small"
          nzType="text"
          type="button"
          class="remove-item"
          [attr.aria-label]="removeLabel + ' ' + item.key"
          (click)="removeItem(item.key)"
        >
          ×
        </button>
      </nz-card>
    </ng-template>
  `,
  styles: `
    nz-masonry {
      margin-bottom: 16px;
    }

    .remove-item {
      position: absolute;
      inset-block-start: 4px;
      inset-inline-end: 4px;
    }
  `
})
export class NzDemoMasonryDynamicComponent {
  readonly addLabel = 'Add item';
  readonly removeLabel = 'Remove item';
  readonly items = signal<ReadonlyArray<NzMasonryItem<number>>>(
    [150, 50, 90, 70, 110, 150, 130, 80].map((data, index) => ({ key: index + 1, data, column: index % 4 }))
  );
  private readonly addButton = viewChild.required<unknown, ElementRef<HTMLButtonElement>>('addButton', {
    read: ElementRef
  });
  private nextKey = 9;

  addItem(): void {
    const key = this.nextKey++;
    this.items.update(items => [...items, { key, data: 70 + ((key * 23) % 80) }]);
  }

  removeItem(key: NzMasonryKey | undefined): void {
    this.items.update(items => items.filter(item => item.key !== key));
    this.addButton().nativeElement.focus();
  }

  saveColumns(layout: Array<NzMasonryLayoutItem<number>>): void {
    if (layout.some((item, index) => item.column !== this.items()[index]?.column)) {
      this.items.set(layout);
    }
  }
}
