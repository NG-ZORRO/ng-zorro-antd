/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { vi } from 'vitest';

import { measureScrollbar } from './measure-scrollbar';

describe('measureScrollbar', () => {
  it('should remeasure after zero and cache non-zero scrollbar size per direction', () => {
    let verticalWidth = 0;
    let horizontalHeight = 0;

    const appendSpy = vi.spyOn(document.body, 'appendChild').mockImplementation(<T extends Node>(node: T): T => {
      if (node instanceof HTMLElement && node.classList.contains('scroll-div-append-to-body')) {
        Object.defineProperty(node, 'offsetWidth', { configurable: true, value: 50 });
        Object.defineProperty(node, 'clientWidth', { configurable: true, value: 50 - verticalWidth });
        Object.defineProperty(node, 'offsetHeight', { configurable: true, value: 50 });
        Object.defineProperty(node, 'clientHeight', { configurable: true, value: 50 - horizontalHeight });
      }
      return HTMLElement.prototype.appendChild.call(document.body, node) as T;
    });

    expect(measureScrollbar('vertical')).toBe(0);
    expect(appendSpy).toHaveBeenCalledTimes(1);

    verticalWidth = 15;
    expect(measureScrollbar('vertical')).toBe(15);
    expect(measureScrollbar('vertical')).toBe(15);
    expect(appendSpy).toHaveBeenCalledTimes(2);

    expect(measureScrollbar('horizontal')).toBe(0);
    expect(appendSpy).toHaveBeenCalledTimes(3);

    horizontalHeight = 17;
    expect(measureScrollbar('horizontal')).toBe(17);
    expect(measureScrollbar('horizontal')).toBe(17);
    expect(appendSpy).toHaveBeenCalledTimes(4);
  });
});
