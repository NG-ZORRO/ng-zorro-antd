/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { Directive, inject, input, TemplateRef } from '@angular/core';

import { NzMasonryItem, NzMasonryItemContext } from './typings';

@Directive({
  selector: 'ng-template[nzMasonryItem]',
  exportAs: 'nzMasonryItem'
})
export class NzMasonryItemDirective<T = unknown> {
  readonly nzMasonryItem = input.required<ReadonlyArray<NzMasonryItem<T>>>();
  readonly templateRef = inject<TemplateRef<NzMasonryItemContext<T>>>(TemplateRef);

  static ngTemplateContextGuard<T>(
    _directive: NzMasonryItemDirective<T>,
    _context: unknown
  ): _context is NzMasonryItemContext<T> {
    return true;
  }
}
