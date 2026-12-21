/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

import { NzMasonryComponent, NzMasonryItemDirective } from 'ng-zorro-antd/masonry';

@Component({
  selector: 'nz-demo-masonry-image',
  imports: [NgOptimizedImage, NzMasonryComponent, NzMasonryItemDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nz-masonry [nzColumns]="4" [nzGutter]="16" [nzItems]="items" [nzItemRender]="photo.templateRef" />
    <ng-template #photo="nzMasonryItem" [nzMasonryItem]="items" let-image="data">
      <img [ngSrc]="image.url" width="480" [height]="image.height" alt="" />
    </ng-template>
  `,
  styles: `
    img {
      display: block;
      width: 100%;
      height: auto;
    }
  `
})
export class NzDemoMasonryImageComponent {
  readonly items = [
    { id: '1510001618818-4b4e3d86bf0f', height: 375 },
    { id: '1507513319174-e556268bb244', height: 600 },
    { id: '1474181487882-5abf3f0ba6c2', height: 320 },
    { id: '1492778297155-7be4c83960c7', height: 450 },
    { id: '1508062878650-88b52897f298', height: 520 },
    { id: '1506158278516-d720e72406fc', height: 340 },
    { id: '1552203274-e3c7bd771d26', height: 405 },
    { id: '1528163186890-de9b86b54b51', height: 530 },
    { id: '1727423304224-6d2fd99b864c', height: 320 },
    { id: '1675090391405-432434e23595', height: 460 },
    { id: '1554196967-97a8602084d9', height: 560 },
    { id: '1491961865842-98f7befd1a60', height: 340 }
  ].map(({ id, height }) => ({
    key: id,
    data: { url: `https://images.unsplash.com/photo-${id}?w=480&h=${height}&fit=crop&auto=format`, height }
  }));
}
