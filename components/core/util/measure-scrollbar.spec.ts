/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { vi } from 'vitest';

import { measureScrollbar } from './measure-scrollbar';

describe('measureScrollbar', () => {
  it('should cache zero scrollbar size for vertical and horizontal directions', () => {
    const appendSpy = vi.spyOn(document.body, 'appendChild').mockImplementation(<T extends Node>(node: T): T => {
      if (node instanceof HTMLElement && node.classList.contains('scroll-div-append-to-body')) {
        Object.defineProperty(node, 'offsetWidth', { configurable: true, value: 50 });
        Object.defineProperty(node, 'clientWidth', { configurable: true, value: 50 });
        Object.defineProperty(node, 'offsetHeight', { configurable: true, value: 50 });
        Object.defineProperty(node, 'clientHeight', { configurable: true, value: 50 });
      }
      return HTMLElement.prototype.appendChild.call(document.body, node) as T;
    });

    expect(measureScrollbar('vertical')).toBe(0);
    expect(measureScrollbar('vertical')).toBe(0);
    expect(appendSpy).toHaveBeenCalledTimes(1);

    expect(measureScrollbar('horizontal')).toBe(0);
    expect(measureScrollbar('horizontal')).toBe(0);
    expect(appendSpy).toHaveBeenCalledTimes(2);
  });
});
