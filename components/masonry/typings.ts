/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { TemplateRef } from '@angular/core';

import { ResponsiveLike } from 'ng-zorro-antd/core/services';

export type NzMasonryKey = string | number;
export type NzMasonryColumns = number | Partial<ResponsiveLike<number>>;
export type NzMasonryGap = number | Partial<ResponsiveLike<number>> | undefined;
export type NzMasonryGutter = NzMasonryGap | readonly [horizontal: NzMasonryGap, vertical: NzMasonryGap];

export interface NzMasonryItem<T = unknown> {
  key?: NzMasonryKey;
  column?: number;
  height?: number;
  content?: TemplateRef<NzMasonryItemContext<T>> | string | number | boolean | null;
  data: T;
}

export interface NzMasonryLayoutItem<T = unknown> extends NzMasonryItem<T> {
  column: number;
}

export interface NzMasonryRenderItem<T = unknown> extends NzMasonryLayoutItem<T> {
  index: number;
}

export interface NzMasonryItemContext<T = unknown> {
  $implicit: NzMasonryRenderItem<T>;
  data: T;
  index: number;
  column: number;
}

export interface NzMasonrySemanticParts<T> {
  root?: T;
  item?: T;
}

export interface NzMasonrySemanticContext<T = unknown> {
  props: {
    columns: number;
    gutter: NzMasonryGutter;
    fresh: boolean;
    items: ReadonlyArray<NzMasonryItem<T>>;
    itemRender: TemplateRef<NzMasonryItemContext<T>> | undefined;
  };
}

type NzMasonrySemantic<T, V> =
  NzMasonrySemanticParts<V> | ((context: NzMasonrySemanticContext<T>) => NzMasonrySemanticParts<V>);

export type NzMasonrySemanticClassNames<T = unknown> = NzMasonrySemantic<T, string>;
export type NzMasonrySemanticStyles<T = unknown> = NzMasonrySemantic<T, Record<string, string | number | null>>;
