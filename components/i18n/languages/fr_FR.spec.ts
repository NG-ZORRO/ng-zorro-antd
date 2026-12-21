/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import en_US from './en_US';
import fr_FR from './fr_FR';

function collectKeys(obj: object, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([key, value]) =>
    value && typeof value === 'object' && !Array.isArray(value)
      ? collectKeys(value, `${prefix}${key}.`)
      : [`${prefix}${key}`]
  );
}

describe('fr_FR locale', () => {
  it('should have all the keys defined in en_US', () => {
    const actual = new Set(collectKeys(fr_FR));
    const missing = collectKeys(en_US).filter(key => !actual.has(key));
    expect(missing).toEqual([]);
  });
});
