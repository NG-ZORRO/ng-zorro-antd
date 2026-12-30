/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import ar_EG from './ar_EG';
import en_US from './en_US';

describe('ar_EG locale', () => {
  it('should provide both ends of quarter and time ranges', () => {
    expect(ar_EG.DatePicker.lang.rangeQuarterPlaceholder).toHaveLength(2);
    expect(ar_EG.DatePicker.timePickerLocale.rangePlaceholder).toHaveLength(2);
    expect(ar_EG.Calendar.timePickerLocale.rangePlaceholder).toHaveLength(2);
    expect(ar_EG.TimePicker.rangePlaceholder).toHaveLength(2);
  });

  it('should provide all Table and Transfer labels', () => {
    for (const component of ['Table', 'Transfer'] as const) {
      const missing = Object.keys(en_US[component]).filter(key => !(key in ar_EG[component]));
      expect(missing).toEqual([]);
    }
  });
});
