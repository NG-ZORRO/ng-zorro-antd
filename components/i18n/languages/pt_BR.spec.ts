/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import en_US from './en_US';
import pt_BR from './pt_BR';

function collectKeys(obj: object, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([key, value]) =>
    value && typeof value === 'object' && !Array.isArray(value)
      ? collectKeys(value, `${prefix}${key}.`)
      : [`${prefix}${key}`]
  );
}

describe('pt_BR locale', () => {
  it('should have all the keys defined in en_US', () => {
    const actual = new Set(collectKeys(pt_BR));
    const missing = collectKeys(en_US).filter(key => !actual.has(key));
    expect(missing).toEqual([]);
  });

  it('should use the Portuguese plural for the transfer unit', () => {
    expect(pt_BR.Transfer.itemsUnit).toBe('itens');
  });
});
