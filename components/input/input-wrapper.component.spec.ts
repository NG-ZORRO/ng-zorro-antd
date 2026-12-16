/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';

import { vi } from 'vitest';

import { updateNonSignalsInput } from 'ng-zorro-antd/core/testing';
import { NzSizeLDSType, NzVariant } from 'ng-zorro-antd/core/types';
import { NzTableModule } from 'ng-zorro-antd/table';

import { NzCountConfig } from './input-wrapper.component';
import { NzInputModule } from './input.module';

describe('input-wrapper', () => {
  let component: InputWithAffixesAndAddonsTestComponent;
  let fixture: ComponentFixture<InputWithAffixesAndAddonsTestComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(InputWithAffixesAndAddonsTestComponent);
    component = fixture.componentInstance;
    fixture.autoDetectChanges();
  });

  it('should be apply affix classes', () => {
    expect(component.withPropAffixes().nativeElement.classList).toContain('ant-input-affix-wrapper');
    expect(component.withContentAffixes().nativeElement.classList).toContain('ant-input-affix-wrapper');
  });

  it('should be apply addon classes', () => {
    expect(component.withPropAddons().nativeElement.classList).toContain('ant-input-group-wrapper');
    expect(component.withContentAddons().nativeElement.classList).toContain('ant-input-group-wrapper');
  });

  it('should be apply mix classes', () => {
    expect(component.withPropMix().nativeElement.classList).toContain('ant-input-group-wrapper');
    expect(component.withPropMix().nativeElement.classList).toContain('ant-input-group-wrapper');
    expect(component.withContentMix().nativeElement.classList).toContain('ant-input-group-wrapper');
    expect(component.withContentMix().nativeElement.querySelector('.ant-input-affix-wrapper')).toBeTruthy();
  });

  it('should be not apply affix or addon classes when only input is present', () => {
    expect(component.onlyInput().nativeElement.classList).not.toContain('ant-input-group-wrapper');
    expect(component.onlyInput().nativeElement.classList).not.toContain('ant-input-affix-wrapper');
  });

  it('should be apply size class', () => {
    component.size.set('large');
    fixture.detectChanges();
    expect(component.withPropAffixes().nativeElement.classList).toContain('ant-input-affix-wrapper-lg');
    expect(component.withPropAddons().nativeElement.classList).toContain('ant-input-group-wrapper-lg');
    component.size.set('small');
    fixture.detectChanges();
    expect(component.withPropAffixes().nativeElement.classList).toContain('ant-input-affix-wrapper-sm');
    expect(component.withPropAddons().nativeElement.classList).toContain('ant-input-group-wrapper-sm');
  });

  it('should be apply disabled class', () => {
    component.disabled.set(true);
    fixture.detectChanges();
    expect(component.withContentAffixes().nativeElement.classList).toContain('ant-input-affix-wrapper-disabled');
  });

  it('should be apply readonly class', () => {
    component.readonly.set(true);
    fixture.detectChanges();
    expect(component.withContentAffixes().nativeElement.classList).toContain('ant-input-affix-wrapper-readonly');
  });

  describe('should be apply variant class', () => {
    it('outlined', () => {
      component.variant.set('outlined');
      fixture.detectChanges();
      expect(component.withContentAffixes().nativeElement.classList).toContain('ant-input-affix-wrapper-outlined');
      expect(component.withContentAddons().nativeElement.classList).toContain('ant-input-group-wrapper-outlined');
      expect(component.withContentMix().nativeElement.classList).toContain('ant-input-group-wrapper-outlined');
      expect(component.withContentMix().nativeElement.querySelector('.ant-input-affix-wrapper-outlined')).toBeTruthy();
    });

    it('filled', () => {
      fixture.detectChanges();
      expect(component.withContentAffixes().nativeElement.classList).not.toContain('ant-input-affix-wrapper-filled');
      expect(component.withContentAddons().nativeElement.classList).not.toContain('ant-input-group-wrapper-filled');
      expect(component.withContentMix().nativeElement.classList).not.toContain('ant-input-group-wrapper-filled');
      expect(component.withContentMix().nativeElement.querySelector('.ant-input-affix-wrapper-filled')).toBeFalsy();
      component.variant.set('filled');
      fixture.detectChanges();
      expect(component.withContentAffixes().nativeElement.classList).toContain('ant-input-affix-wrapper-filled');
      expect(component.withContentAddons().nativeElement.classList).toContain('ant-input-group-wrapper-filled');
      expect(component.withContentMix().nativeElement.classList).toContain('ant-input-group-wrapper-filled');
      expect(component.withContentMix().nativeElement.querySelector('.ant-input-affix-wrapper-filled')).toBeTruthy();
    });

    it('borderless', () => {
      fixture.detectChanges();
      expect(component.withContentAffixes().nativeElement.classList).not.toContain(
        'ant-input-affix-wrapper-borderless'
      );
      expect(component.withContentAddons().nativeElement.classList).not.toContain('ant-input-group-wrapper-borderless');
      expect(component.withContentMix().nativeElement.classList).not.toContain('ant-input-group-wrapper-borderless');
      expect(component.withContentMix().nativeElement.querySelector('.ant-input-affix-wrapper-borderless')).toBeFalsy();
      component.variant.set('borderless');
      fixture.detectChanges();
      expect(component.withContentAffixes().nativeElement.classList).toContain('ant-input-affix-wrapper-borderless');
      expect(component.withContentAddons().nativeElement.classList).toContain('ant-input-group-wrapper-borderless');
      expect(component.withContentMix().nativeElement.classList).toContain('ant-input-group-wrapper-borderless');
      expect(
        component.withContentMix().nativeElement.querySelector('.ant-input-affix-wrapper-borderless')
      ).toBeTruthy();
    });

    it('underlined', () => {
      fixture.detectChanges();
      expect(component.withContentAffixes().nativeElement.classList).not.toContain(
        'ant-input-affix-wrapper-underlined'
      );
      expect(component.withContentAddons().nativeElement.classList).not.toContain('ant-input-group-wrapper-underlined');
      expect(component.withContentMix().nativeElement.classList).not.toContain('ant-input-group-wrapper-underlined');
      expect(component.withContentMix().nativeElement.querySelector('.ant-input-affix-wrapper-underlined')).toBeFalsy();
      component.variant.set('underlined');
      fixture.detectChanges();
      expect(component.withContentAffixes().nativeElement.classList).toContain('ant-input-affix-wrapper-underlined');
      expect(component.withContentAddons().nativeElement.classList).toContain('ant-input-group-wrapper-underlined');
      expect(component.withContentMix().nativeElement.classList).toContain('ant-input-group-wrapper-underlined');
      expect(
        component.withContentMix().nativeElement.querySelector('.ant-input-affix-wrapper-underlined')
      ).toBeTruthy();
    });
  });

  it('should be handle focus / blur', async () => {
    await stabilize(fixture);
    let inputElement = component.withContentAffixes().nativeElement.querySelector('input')!;
    inputElement.focus();
    await stabilize(fixture);
    expect(component.withContentAffixes().nativeElement.classList).toContain('ant-input-affix-wrapper-focused');
    inputElement.blur();
    await stabilize(fixture);
    expect(component.withContentAffixes().nativeElement.classList).not.toContain('ant-input-affix-wrapper-focused');

    inputElement = component.withContentMix().nativeElement.querySelector('input')!;
    inputElement.focus();
    await stabilize(fixture);
    expect(component.withContentMix().nativeElement.querySelector('.ant-input-affix-wrapper-focused')).toBeTruthy();
    inputElement.blur();
    await stabilize(fixture);
    expect(component.withContentMix().nativeElement.querySelector('.ant-input-affix-wrapper-focused')).toBeFalsy();
  });
});

describe('input-wrapper with table', () => {
  it('should apply affix classes on initial render', () => {
    const fixture = TestBed.createComponent(InputWrapperWithTableTestComponent);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('nz-input-wrapper').classList).toContain('ant-input-affix-wrapper');
  });
});

describe('input-wrapper allow clear', () => {
  let component: InputAllowClearTestComponent;
  let fixture: ComponentFixture<InputAllowClearTestComponent>;
  let clearIconElement: HTMLElement;

  beforeEach(() => {
    fixture = TestBed.createComponent(InputAllowClearTestComponent);
    component = fixture.componentInstance;
    fixture.autoDetectChanges();
    clearIconElement = fixture.nativeElement.querySelector('.ant-input-clear-icon');
  });

  it('should be show clear icon when input has value', async () => {
    expect(clearIconElement.classList).toContain('ant-input-clear-icon-hidden');
    component.value.set('test');
    await stabilize(fixture);
    expect(clearIconElement.classList).not.toContain('ant-input-clear-icon-hidden');
    component.value.set('');
    await stabilize(fixture);
    expect(clearIconElement.classList).toContain('ant-input-clear-icon-hidden');
  });

  it('should be clear input value when click clear icon', async () => {
    component.value.set('test');
    await stabilize(fixture);
    clearIconElement.click();
    await stabilize(fixture);
    expect(component.value()).toBe('');
    expect(clearIconElement.classList).toContain('ant-input-clear-icon-hidden');
  });

  it('should be not show clear icon when input is disabled or readonly', async () => {
    component.value.set('test');
    component.disabled.set(true);
    component.readonly.set(false);
    await stabilize(fixture);
    expect(clearIconElement.classList).toContain('ant-input-clear-icon-hidden');
    component.disabled.set(false);
    component.readonly.set(true);
    await stabilize(fixture);
    expect(clearIconElement.classList).toContain('ant-input-clear-icon-hidden');
  });

  it('should be not show clear icon when nzAllowClear is false', async () => {
    component.value.set('test');
    component.allowClear.set(false);
    await stabilize(fixture);
    expect(fixture.nativeElement.querySelector('.ant-input-clear-icon')).toBeFalsy();
  });

  it('should be emit nzClear event when click clear icon', async () => {
    vi.spyOn(component, 'onClear');
    component.value.set('test');
    await stabilize(fixture);
    expect(component.onClear).not.toHaveBeenCalled();
    clearIconElement.click();
    await stabilize(fixture);
    expect(component.onClear).toHaveBeenCalled();
  });
});

describe('input-wrapper allow clear with Signal Forms', () => {
  let component: InputAllowClearSignalFormTestComponent;
  let fixture: ComponentFixture<InputAllowClearSignalFormTestComponent>;
  let clearIconElement: HTMLElement;

  beforeEach(() => {
    fixture = TestBed.createComponent(InputAllowClearSignalFormTestComponent);
    component = fixture.componentInstance;
    fixture.autoDetectChanges();
    clearIconElement = fixture.nativeElement.querySelector('.ant-input-clear-icon');
  });

  it('should be clear input value when click clear icon', async () => {
    component.model.set({ name: 'test' });
    await stabilize(fixture);
    expect(clearIconElement.classList).not.toContain('ant-input-clear-icon-hidden');

    // A Signal Forms binding provides a read-only interop `NgControl`, so
    // writing through `ngControl.control.setValue` threw and left the value
    // in place.
    clearIconElement.click();
    await stabilize(fixture);

    expect(component.model().name).toBe('');
    expect(fixture.nativeElement.querySelector('input').value).toBe('');
    expect(clearIconElement.classList).toContain('ant-input-clear-icon-hidden');
  });

  it('should be emit nzClear event when click clear icon', async () => {
    vi.spyOn(component, 'onClear');
    component.model.set({ name: 'test' });
    await stabilize(fixture);

    // The throw happened before the event was emitted, so nzClear never fired
    // and callers could not work around the missing write themselves.
    clearIconElement.click();
    await stabilize(fixture);

    expect(component.onClear).toHaveBeenCalled();
  });

  it('should be count the value as it changes', async () => {
    const fixtureWithCount = TestBed.createComponent(InputCountSignalFormTestComponent);
    fixtureWithCount.autoDetectChanges();
    await stabilize(fixtureWithCount);

    const count = (): string | undefined =>
      fixtureWithCount.nativeElement.querySelector('.ant-input-show-count-suffix')?.textContent?.trim();
    expect(count()).toBe('0/10');

    // Counting used to read `ngControl.valueChanges`, which the interop object
    // does not expose, so the count stayed at its initial value forever.
    fixtureWithCount.componentInstance.model.set({ name: 'test' });
    await stabilize(fixtureWithCount);

    expect(count()).toBe('4/10');
  });
});

describe('input-wrapper with count config and a number control', () => {
  let fixture: ComponentFixture<InputCountNumberControlTestComponent>;
  let component: InputCountNumberControlTestComponent;

  beforeEach(() => {
    fixture = TestBed.createComponent(InputCountNumberControlTestComponent);
    component = fixture.componentInstance;
    fixture.autoDetectChanges();
  });

  it('should count the stringified value and keep the control value numeric', async () => {
    await stabilize(fixture);
    const count = (): string | undefined =>
      fixture.nativeElement.querySelector('.ant-input-show-count-suffix')?.textContent?.trim();
    expect(count()).toBe('0/10');

    // The count used to read the control's raw value, so a numeric control
    // made `formattedValue.length` evaluate to `undefined` and the count
    // effect wrote the stringified value back into the numeric control.
    component.control.setValue(12345);
    await stabilize(fixture);

    expect(count()).toBe('5/10');
    expect(component.control.value).toBe(12345);
  });

  it('should pass a string to exceedFormatter and clamp the value', async () => {
    component.control.setValue(123456789012);
    await stabilize(fixture);

    expect(component.formatterValues.every(value => typeof value === 'string')).toBe(true);
    expect(fixture.nativeElement.querySelector('input').value).toBe('1234567890');
  });
});

describe('input-wrapper with count config', () => {
  let fixture: ComponentFixture<InputWithCountTestComponent>;
  let component: InputWithCountTestComponent;

  beforeEach(() => {
    fixture = TestBed.createComponent(InputWithCountTestComponent);
    component = fixture.componentInstance;
  });

  describe('should be work with show count', () => {
    it('should be show/hidden count suffix', () => {
      component.showCount.set(false);
      fixture.detectChanges();
      expect(component.withShowCount().nativeElement.classList).not.toContain('ant-input-out-of-range');
      expect(component.withShowCount().nativeElement.querySelector('.ant-input-show-count-suffix')).toBeFalsy();

      component.showCount.set(true);
      fixture.detectChanges();
      expect(component.withShowCount().nativeElement.classList).not.toContain('ant-input-out-of-range');
      expect(component.withShowCount().nativeElement.querySelector('.ant-input-show-count-suffix')).toBeTruthy();
    });

    it('should be correct counting', async () => {
      component.value.set('');
      component.showCount.set(true);
      fixture.detectChanges();
      expect(component.withShowCount().nativeElement.classList).not.toContain('ant-input-out-of-range');
      expect(component.withShowCount().nativeElement.querySelector('.ant-input-show-count-suffix').textContent).toEqual(
        '0'
      );

      component.value.set('Hello');
      await stabilize(fixture);
      expect(component.withShowCount().nativeElement.classList).not.toContain('ant-input-out-of-range');
      expect(component.withShowCount().nativeElement.querySelector('.ant-input-show-count-suffix').textContent).toEqual(
        '5'
      );
    });
  });

  describe('should be work with count / max', () => {
    it('should be show/hidden count suffix', () => {
      component.showCount.set(false);
      fixture.detectChanges();
      expect(component.withCountConfig().nativeElement.classList).not.toContain('ant-input-out-of-range');
      expect(component.withCountConfig().nativeElement.querySelector('.ant-input-show-count-suffix')).toBeFalsy();

      component.showCount.set(true);
      fixture.detectChanges();
      expect(component.withCountConfig().nativeElement.classList).not.toContain('ant-input-out-of-range');
      expect(component.withCountConfig().nativeElement.querySelector('.ant-input-show-count-suffix')).toBeTruthy();
    });

    it('should be correct counting', async () => {
      component.showCount.set(true);
      component.countConfig.set({ max: 10 });
      component.value.set('Hello');
      await stabilize(fixture);
      expect(component.withCountConfig().nativeElement.classList).not.toContain('ant-input-out-of-range');
      expect(
        component.withCountConfig().nativeElement.querySelector('.ant-input-show-count-suffix').textContent
      ).toEqual('5/10');

      component.value.set('Hello World');
      await stabilize(fixture);
      expect(component.withCountConfig().nativeElement.classList).toContain('ant-input-out-of-range');
      expect(
        component.withCountConfig().nativeElement.querySelector('.ant-input-show-count-suffix').textContent
      ).toEqual('11/10');

      component.countConfig.set({ max: 20 });
      await stabilize(fixture);
      expect(component.withCountConfig().nativeElement.classList).not.toContain('ant-input-out-of-range');
      expect(
        component.withCountConfig().nativeElement.querySelector('.ant-input-show-count-suffix').textContent
      ).toEqual('11/20');
    });
  });

  describe('should be work with count / max / strategy / formatter', () => {
    it('should be show/hidden count suffix', () => {
      component.showCount.set(false);
      fixture.detectChanges();
      expect(component.withCountConfig().nativeElement.classList).not.toContain('ant-input-out-of-range');
      expect(component.withCountConfig().nativeElement.querySelector('.ant-input-show-count-suffix')).toBeFalsy();

      component.showCount.set(true);
      fixture.detectChanges();
      expect(component.withCountConfig().nativeElement.classList).not.toContain('ant-input-out-of-range');
      expect(component.withCountConfig().nativeElement.querySelector('.ant-input-show-count-suffix')).toBeTruthy();
    });

    it('should be correct counting', async () => {
      component.showCount.set(true);
      component.countConfig.set({ max: 10, strategy: countStrategyFn });
      component.value.set('Hello');
      await stabilize(fixture);
      expect(component.withCountConfig().nativeElement.classList).not.toContain('ant-input-out-of-range');
      expect(
        component.withCountConfig().nativeElement.querySelector('.ant-input-show-count-suffix').textContent
      ).toEqual('5/10');

      component.countConfig.set({ max: 10, strategy: countStrategyFn });
      component.value.set('HelloWorld');
      await stabilize(fixture);
      expect(component.withCountConfig().nativeElement.classList).not.toContain('ant-input-out-of-range');
      expect(
        component.withCountConfig().nativeElement.querySelector('.ant-input-show-count-suffix').textContent
      ).toEqual('10/10');
    });

    it('should be work count strategy', async () => {
      component.showCount.set(true);
      component.countConfig.set({ max: 10, strategy: countStrategyFn });
      component.value.set('Hello');
      await stabilize(fixture);
      expect(component.withCountConfig().nativeElement.classList).not.toContain('ant-input-out-of-range');
      expect(
        component.withCountConfig().nativeElement.querySelector('.ant-input-show-count-suffix').textContent
      ).toEqual('5/10');

      component.value.set('🔥🔥🔥');
      await stabilize(fixture);
      expect(component.withCountConfig().nativeElement.classList).not.toContain('ant-input-out-of-range');
      expect(
        component.withCountConfig().nativeElement.querySelector('.ant-input-show-count-suffix').textContent
      ).toEqual('3/10');

      component.value.set('Hello🔥🔥🔥');
      await stabilize(fixture);
      expect(component.withCountConfig().nativeElement.classList).not.toContain('ant-input-out-of-range');
      expect(
        component.withCountConfig().nativeElement.querySelector('.ant-input-show-count-suffix').textContent
      ).toEqual('8/10');
    });

    it('should be work exceedFormatter', async () => {
      component.showCount.set(true);
      component.countConfig.set({ max: 10, strategy: countStrategyFn, exceedFormatter: exceedFormatterFn });
      component.value.set('HelloWorld NG-ZORRO');
      await stabilize(fixture);
      expect(component.withCountConfig().nativeElement.classList).not.toContain('ant-input-out-of-range');
      expect(
        component.withCountConfig().nativeElement.querySelector('.ant-input-show-count-suffix').textContent
      ).toEqual('10/10');
      expect(component.withCountConfig().nativeElement.querySelector('.ant-input').value).toEqual('HelloWorld');

      component.value.set('Hello🔥🔥🔥🔥🔥World');
      await stabilize(fixture);
      expect(component.withCountConfig().nativeElement.classList).not.toContain('ant-input-out-of-range');
      expect(
        component.withCountConfig().nativeElement.querySelector('.ant-input-show-count-suffix').textContent
      ).toEqual('10/10');
      expect(component.withCountConfig().nativeElement.querySelector('.ant-input').value).toEqual('Hello🔥🔥🔥🔥🔥');
    });
  });
});

async function stabilize<T>(fixture: ComponentFixture<T>): Promise<void> {
  await updateNonSignalsInput(fixture);
  fixture.detectChanges();
}

@Component({
  imports: [NzInputModule, FormsModule],
  template: `
    <nz-input-wrapper [nzAllowClear]="allowClear()" (nzClear)="onClear()">
      <input nz-input [(ngModel)]="value" [disabled]="disabled()" [readonly]="readonly()" />
    </nz-input-wrapper>
  `
})
class InputAllowClearTestComponent {
  readonly value = signal('');
  readonly allowClear = signal(true);
  readonly disabled = signal(false);
  readonly readonly = signal(false);

  onClear(): void {}
}

@Component({
  imports: [NzInputModule, ReactiveFormsModule, NzTableModule],
  template: `
    <nz-input-wrapper>
      <input nz-input [formControl]="control" />
      <ng-container nzInputSuffix>
        <span nz-icon nzType="search"></span>
      </ng-container>
    </nz-input-wrapper>

    <nz-table></nz-table>
  `
})
class InputWrapperWithTableTestComponent {
  readonly control = new FormControl('');
}

@Component({
  imports: [NzInputModule, FormField],
  template: `
    <nz-input-wrapper nzAllowClear (nzClear)="onClear()">
      <input nz-input [formField]="form.name" />
    </nz-input-wrapper>
  `
})
class InputAllowClearSignalFormTestComponent {
  readonly model = signal({ name: '' });
  readonly form = form(this.model);

  onClear(): void {}
}

@Component({
  imports: [NzInputModule, FormField],
  template: `
    <nz-input-wrapper nzShowCount [nzCount]="{ max: 10 }">
      <input nz-input [formField]="form.name" />
    </nz-input-wrapper>
  `
})
class InputCountSignalFormTestComponent {
  readonly model = signal({ name: '' });
  readonly form = form(this.model);
}

@Component({
  imports: [NzInputModule, ReactiveFormsModule],
  template: `
    <nz-input-wrapper nzShowCount [nzCount]="countConfig">
      <input nz-input type="number" [formControl]="control" />
    </nz-input-wrapper>
  `
})
class InputCountNumberControlTestComponent {
  readonly control = new FormControl<number | null>(null);
  readonly formatterValues: string[] = [];
  readonly countConfig: NzCountConfig = {
    max: 10,
    exceedFormatter: (value, { max }) => {
      this.formatterValues.push(value);
      return runes(value).slice(0, max).join('');
    }
  };
}

@Component({
  imports: [NzInputModule],
  template: `
    <nz-input-wrapper #withPropAffixes nzPrefix="Prefix" nzSuffix="Suffix">
      <input nz-input [nzSize]="size()" [nzVariant]="variant()" [disabled]="disabled()" [readonly]="readonly()" />
    </nz-input-wrapper>

    <nz-input-wrapper #withContentAffixes>
      <span nzInputPrefix>Prefix</span>
      <input nz-input [nzSize]="size()" [nzVariant]="variant()" [disabled]="disabled()" [readonly]="readonly()" />
      <span nzInputSuffix>Suffix</span>
    </nz-input-wrapper>

    <nz-input-wrapper #withPropAddons nzAddonBefore="Before" nzAddonAfter="After">
      <input nz-input [nzSize]="size()" [nzVariant]="variant()" [disabled]="disabled()" [readonly]="readonly()" />
    </nz-input-wrapper>

    <nz-input-wrapper #withContentAddons>
      <span nzInputAddonBefore>Before</span>
      <input nz-input [nzSize]="size()" [nzVariant]="variant()" [disabled]="disabled()" [readonly]="readonly()" />
      <span nzInputAddonAfter>After</span>
    </nz-input-wrapper>

    <nz-input-wrapper #withPropMix nzAddonBefore="Before" nzAddonAfter="After" nzPrefix="Prefix" nzSuffix="Suffix">
      <input nz-input [nzSize]="size()" [nzVariant]="variant()" [disabled]="disabled()" [readonly]="readonly()" />
    </nz-input-wrapper>

    <nz-input-wrapper #withContentMix>
      <span nzInputAddonBefore>Before</span>
      <span nzInputPrefix>Prefix</span>
      <input nz-input [nzSize]="size()" [nzVariant]="variant()" [disabled]="disabled()" [readonly]="readonly()" />
      <span nzInputSuffix>Suffix</span>
      <span nzInputAddonAfter>After</span>
    </nz-input-wrapper>

    <nz-input-wrapper #onlyInput>
      <input nz-input [nzSize]="size()" [nzVariant]="variant()" [disabled]="disabled()" [readonly]="readonly()" />
    </nz-input-wrapper>
  `
})
class InputWithAffixesAndAddonsTestComponent {
  readonly size = signal<NzSizeLDSType>('default');
  readonly disabled = signal(false);
  readonly readonly = signal(false);
  readonly variant = signal<NzVariant>('outlined');

  readonly withPropAffixes = viewChild.required('withPropAffixes', { read: ElementRef });
  readonly withContentAffixes = viewChild.required('withContentAffixes', { read: ElementRef });
  readonly withPropAddons = viewChild.required('withPropAddons', { read: ElementRef });
  readonly withContentAddons = viewChild.required('withContentAddons', { read: ElementRef });
  readonly withPropMix = viewChild.required('withPropMix', { read: ElementRef });
  readonly withContentMix = viewChild.required('withContentMix', { read: ElementRef });
  readonly onlyInput = viewChild.required('onlyInput', { read: ElementRef });
}

@Component({
  imports: [FormsModule, NzInputModule],
  template: `
    <nz-input-wrapper #withShowCount [nzShowCount]="showCount()">
      <input nz-input [(ngModel)]="value" />
    </nz-input-wrapper>

    <nz-input-wrapper #withCountConfig [nzShowCount]="showCount()" [nzCount]="countConfig()">
      <input nz-input [(ngModel)]="value" />
    </nz-input-wrapper>
  `
})
export class InputWithCountTestComponent {
  readonly value = signal('');
  readonly showCount = signal(false);
  readonly countConfig = signal<NzCountConfig>({});

  readonly withShowCount = viewChild.required('withShowCount', { read: ElementRef });
  readonly withCountConfig = viewChild.required('withCountConfig', { read: ElementRef });
}

const runes = (str: string): string[] => [...str];
const countStrategyFn = (v: string): number => runes(v).length;
const exceedFormatterFn = (v: string, { max }: { max: number }): string => runes(v).slice(0, max).join('');
