/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { DestroyRef, Directive, inject } from '@angular/core';

import { NZ_INPUT_WRAPPER } from './tokens';

function registerInputAffix(): void {
  const inputWrapper = inject(NZ_INPUT_WRAPPER, { host: true, optional: true });

  if (inputWrapper) {
    inputWrapper.registerAffix();
    inject(DestroyRef).onDestroy(() => inputWrapper.unregisterAffix());
  }
}

@Directive({
  selector: '[nzInputPrefix]'
})
export class NzInputPrefixDirective {
  constructor() {
    registerInputAffix();
  }
}

@Directive({
  selector: '[nzInputSuffix]'
})
export class NzInputSuffixDirective {
  constructor() {
    registerInputAffix();
  }
}
