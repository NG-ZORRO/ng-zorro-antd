/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { BreakpointBooleanMap, responsiveArray } from 'ng-zorro-antd/core/services';

import { NzMasonryGap, NzMasonryItem } from './typings';

export function resolveMasonryValue(value: NzMasonryGap, screens: Partial<BreakpointBooleanMap>): number | undefined {
  if (value === undefined || typeof value === 'number') {
    return value;
  }

  const breakpoint = responsiveArray.find(screen => screens[screen] && value[screen] !== undefined);
  return breakpoint ? value[breakpoint] : undefined;
}

interface MasonryPosition {
  column: number;
  top: number;
}

export interface MasonryLayout {
  positions: MasonryPosition[];
  height: number;
}

export function placeMasonryItems(
  items: readonly NzMasonryItem[],
  heights: readonly number[],
  columns: number,
  gutter: number
): MasonryLayout {
  const columnHeights = Array.from({ length: columns }, () => 0);
  let height = 0;

  const positions = items.map((item, index) => {
    let column = 0;
    if (item.column !== undefined && Number.isFinite(item.column)) {
      column = Math.max(0, Math.min(Math.trunc(item.column), columns - 1));
    } else {
      for (let candidate = 1; candidate < columns; candidate++) {
        if (columnHeights[candidate] < columnHeights[column]) {
          column = candidate;
        }
      }
    }

    const top = columnHeights[column];
    const bottom = top + heights[index];
    columnHeights[column] = bottom + gutter;
    height = Math.max(height, bottom);
    return { column, top };
  });

  return { positions, height };
}

/** Compare data structurally while keeping templates and other class instances by identity. */
export function masonryItemsEqual(
  first: unknown,
  second: unknown,
  visited = new WeakMap<object, WeakSet<object>>()
): boolean {
  if (Object.is(first, second)) {
    return true;
  }

  if (typeof first !== 'object' || first === null || typeof second !== 'object' || second === null) {
    return false;
  }

  const prototype: unknown = Object.getPrototypeOf(first);
  if (prototype !== Object.getPrototypeOf(second)) {
    return false;
  }
  if (Array.isArray(first) && Array.isArray(second)) {
    if (first.length !== second.length) {
      return false;
    }
  } else if (prototype !== Object.prototype && prototype !== null) {
    return false;
  }

  const matches = visited.get(first) ?? new WeakSet<object>();
  if (matches.has(second)) {
    return true;
  }
  matches.add(second);
  visited.set(first, matches);

  const left = first as Record<string, unknown>;
  const right = second as Record<string, unknown>;
  const keys = Object.keys(left);
  return (
    keys.length === Object.keys(right).length &&
    keys.every(key => Object.hasOwn(right, key) && masonryItemsEqual(left[key], right[key], visited))
  );
}
