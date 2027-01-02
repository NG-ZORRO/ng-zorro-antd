/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { BACKSPACE } from '@angular/cdk/keycodes';
import { Component, DebugElement } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormArray, FormControl, ReactiveFormsModule } from '@angular/forms';
import { By } from '@angular/platform-browser';

import { vi } from 'vitest';

import { NzSafeAny } from 'ng-zorro-antd/core/types';
import { NzInputOtpComponent } from 'ng-zorro-antd/input/input-otp.component';

describe('NzInputOtpComponent', () => {
  let component: NzInputOtpComponent;
  let fixture: ComponentFixture<NzInputOtpComponent>;
  let inputElements: DebugElement[];

  beforeEach(() => {
    fixture = TestBed.createComponent(NzInputOtpComponent);
    component = fixture.componentInstance;
    component.nzLength = 6;
    fixture.detectChanges();

    inputElements = fixture.debugElement.queryAll(By.css('.ant-otp-input'));
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form controls based on nzLength', () => {
    expect(component['otpArray'].controls).toBeTruthy();
    expect(component['otpArray'].length).toBe(6);
  });

  it('should format the value on input using nzFormatter', () => {
    component.nzFormatter = value => value.toUpperCase();
    inputElements[0].nativeElement.value = 'a';
    inputElements[0].triggerEventHandler('input', { target: inputElements[0].nativeElement });

    fixture.detectChanges();
    expect(component['otpArray'].at(0).value).toBe('A');
  });

  it('should apply nzMask if defined', () => {
    component.nzMask = '*';
    inputElements[0].nativeElement.value = '1';
    inputElements[0].triggerEventHandler('input', { target: inputElements[0].nativeElement });

    fixture.detectChanges();
    expect(component['otpArray'].at(0).value).toBe('*');
    expect(component['internalValue'][0]).toBe('1');
  });

  it('should focus on the next input after input is entered', () => {
    vi.spyOn(inputElements[1].nativeElement, 'focus');
    inputElements[0].nativeElement.value = '2';
    inputElements[0].triggerEventHandler('input', { target: inputElements[0].nativeElement });

    fixture.detectChanges();
    expect(inputElements[1].nativeElement.focus).toHaveBeenCalled();
  });

  it('should handle Backspace key to delete and select on previous input', () => {
    inputElements[1].nativeElement.value = '3';
    inputElements[1].triggerEventHandler('input', { target: inputElements[1].nativeElement });
    fixture.detectChanges();

    vi.spyOn(inputElements[0].nativeElement, 'select');
    const event = new KeyboardEvent('keydown', { keyCode: BACKSPACE });
    inputElements[1].triggerEventHandler('keydown', event);

    fixture.detectChanges();
    expect(inputElements[0].nativeElement.select).toHaveBeenCalled();
    expect(component['otpArray'].at(1).value).toBe('');
  });

  it('should handle paste event and correctly distribute characters', () => {
    const event = new ClipboardEvent('paste', {
      clipboardData: new DataTransfer()
    });
    event.clipboardData?.setData('text', '123456');
    vi.spyOn(event, 'preventDefault');

    inputElements[0].triggerEventHandler('paste', event);
    fixture.detectChanges();

    expect(event.preventDefault).toHaveBeenCalled();
    expect(component['otpArray'].at(0).value).toBe('1');
    expect(component['otpArray'].at(1).value).toBe('2');
    expect(component['otpArray'].at(2).value).toBe('3');
    expect(component['otpArray'].at(3).value).toBe('4');
    expect(component['otpArray'].at(4).value).toBe('5');
    expect(component['otpArray'].at(5).value).toBe('6');
  });

  it('should update internal value correctly on paste event with nzMask', () => {
    component.nzMask = '*';
    const event = new ClipboardEvent('paste', {
      clipboardData: new DataTransfer()
    });
    event.clipboardData?.setData('text', '789');
    vi.spyOn(event, 'preventDefault');

    inputElements[0].triggerEventHandler('paste', event);
    fixture.detectChanges();

    expect(event.preventDefault).toHaveBeenCalled();
    expect(component['otpArray'].at(0).value).toBe('*');
    expect(component['internalValue'][0]).toBe('7');
    expect(component['otpArray'].at(1).value).toBe('*');
    expect(component['internalValue'][1]).toBe('8');
    expect(component['otpArray'].at(2).value).toBe('*');
    expect(component['internalValue'][2]).toBe('9');
  });

  it('should disable all inputs when setDisabledState is called with true', () => {
    component.setDisabledState(true);
    fixture.detectChanges();

    inputElements.forEach(input => {
      expect(input.nativeElement.disabled).toBe(true);
    });
  });

  it('should recreate form array when nzLength changes', () => {
    component.nzLength = 6;
    component['createFormArray']();
    const initialFormArray = component['otpArray'];

    component.nzLength = 8;
    component.ngOnChanges({
      nzLength: {
        currentValue: 8,
        previousValue: 6,
        firstChange: false,
        isFirstChange: () => false
      }
    });

    expect(component['otpArray']).not.toBe(initialFormArray);
    expect(component['otpArray'].length).toBe(8);
  });

  it('should set disabled state correctly when disabled input changes', () => {
    (component as NzSafeAny)['otpArray'] = new FormArray([]);
    const spy = vi.spyOn(component['otpArray'], 'disable');
    const enableSpy = vi.spyOn(component['otpArray'], 'enable');

    component.disabled = true;
    component.ngOnChanges({
      disabled: {
        currentValue: true,
        previousValue: false,
        firstChange: false,
        isFirstChange: () => false
      }
    });

    expect(spy).toHaveBeenCalled();
    expect(enableSpy).not.toHaveBeenCalled();
  });

  it('should reset form array if the provided value is empty', () => {
    const spy = vi.spyOn(component['otpArray'], 'reset');

    component.writeValue('');

    expect(spy).toHaveBeenCalled();
  });

  it('should set formatted values correctly in the form array', () => {
    component.nzFormatter = value => value.toUpperCase();
    component['createFormArray']();

    component.writeValue('abcd');

    expect(component['otpArray'].at(0).value).toBe('A');
    expect(component['otpArray'].at(1).value).toBe('B');
    expect(component['otpArray'].at(2).value).toBe('C');
    expect(component['otpArray'].at(3).value).toBe('D');
  });

  it('should register onChange callback', () => {
    const callback = vi.fn();
    component.registerOnChange(callback);

    component['onChangeCallback']?.('test value');

    expect(callback).toHaveBeenCalledWith('test value');
  });

  it('should register onTouched callback', () => {
    const callback = vi.fn();
    component.registerOnTouched(callback);

    component.onTouched();

    expect(callback).toHaveBeenCalled();
  });

  it('should enable form array when setDisabledState is called with false', () => {
    component['otpArray'] = new FormArray<FormControl<string>>([
      new FormControl<string>('', { nonNullable: true }),
      new FormControl<string>('', { nonNullable: true }),
      new FormControl<string>('', { nonNullable: true }),
      new FormControl<string>('', { nonNullable: true }),
      new FormControl<string>('', { nonNullable: true }),
      new FormControl<string>('', { nonNullable: true })
    ]);

    const spy = vi.spyOn(component['otpArray'], 'enable');
    const disableSpy = vi.spyOn(component['otpArray'], 'disable');

    component.setDisabledState(false);

    expect(spy).toHaveBeenCalled();
    expect(disableSpy).not.toHaveBeenCalled();
  });

  it('should call onChangeCallback with the joined internalValue', () => {
    component['internalValue'] = ['1', '2', '3', '4', '5', '6'];
    const callback = vi.fn();
    component['onChangeCallback'] = callback;

    component['emitValue']();

    expect(callback).toHaveBeenCalledWith('123456');
  });
});

describe('NzInputOtpComponent in a reactive form', () => {
  let fixture: ComponentFixture<NzTestInputOtpFormComponent>;
  let control: FormControl<string | null>;
  let emitted: Array<string | null>;

  function setup(value: string | null, mask: string | null = null): void {
    fixture = TestBed.createComponent(NzTestInputOtpFormComponent);
    control = fixture.componentInstance.control;
    fixture.componentInstance.mask = mask;
    control.setValue(value);
    fixture.detectChanges();
    emitted = [];
    control.valueChanges.subscribe(v => emitted.push(v));
  }

  function boxes(): HTMLInputElement[] {
    return Array.from(fixture.nativeElement.querySelectorAll('.ant-otp-input'));
  }

  function type(index: number, char: string): void {
    boxes()[index].value = char;
    boxes()[index].dispatchEvent(new Event('input'));
    fixture.detectChanges();
  }

  it('should keep the initial value behind the mask when a box is edited', () => {
    setup('1234', '*');
    expect(boxes().map(box => box.value)).toEqual(['*', '*', '*', '*']);

    type(1, '9');

    expect(control.value).toBe('1934');
  });

  it('should keep the value when disabled and enabled with a mask', () => {
    setup(null, '*');
    '1234'.split('').forEach((char, index) => type(index, char));
    expect(control.value).toBe('1234');

    control.disable();
    expect(control.value).toBe('1234');
    control.enable();
    expect(control.value).toBe('1234');
  });

  it('should not show the mask in empty boxes', () => {
    setup(null, '*');
    expect(boxes().map(box => box.value)).toEqual(['', '', '', '']);

    type(0, '1');
    control.reset();
    fixture.detectChanges();
    expect(boxes().map(box => box.value)).toEqual(['', '', '', '']);
  });

  it('should be pristine and emit once when the control is reset', () => {
    setup('1234');
    type(0, '9');
    emitted = [];

    control.reset();

    expect(control.value).toBeNull();
    expect(control.pristine).toBe(true);
    expect(emitted).toEqual([null]);

    type(0, '5');
    expect(control.value).toBe('5');
  });

  it('should clear the remaining boxes when a shorter value is written', () => {
    setup('1234');

    control.setValue('56');
    fixture.detectChanges();

    expect(boxes().map(box => box.value)).toEqual(['5', '6', '', '']);
  });
});

@Component({
  imports: [NzInputOtpComponent, ReactiveFormsModule],
  template: `<nz-input-otp [formControl]="control" [nzLength]="4" [nzMask]="mask" />`
})
class NzTestInputOtpFormComponent {
  readonly control = new FormControl<string | null>(null);
  mask: string | null = null;
}
