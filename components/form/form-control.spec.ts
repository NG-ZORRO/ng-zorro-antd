/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import {
  AnimationCallbackEvent,
  ChangeDetectorRef,
  Component,
  DebugElement,
  inject,
  provideCheckNoChangesConfig,
  signal,
  viewChild
} from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormControlName,
  FormGroup,
  FormsModule,
  NgModel,
  ReactiveFormsModule,
  ValidatorFn,
  Validators
} from '@angular/forms';
import { form, FormField, required } from '@angular/forms/signals';
import { By } from '@angular/platform-browser';
import { Subject } from 'rxjs';

import { vi } from 'vitest';

import { provideNzNoAnimation } from 'ng-zorro-antd/core/animation';
import { nextAnimationFrame } from 'ng-zorro-antd/core/testing';
import { NzSafeAny } from 'ng-zorro-antd/core/types';
import { en_US, NzI18nService } from 'ng-zorro-antd/i18n';
import { NzInputModule } from 'ng-zorro-antd/input';

import { NzFormControlComponent } from './form-control.component';
import { NzFormItemComponent } from './form-item.component';
import { NzFormModule } from './form.module';

const statusMap = {
  warning: 'ant-form-item-has-warning',
  validating: 'ant-form-item-is-validating',
  pending: 'ant-form-item-is-validating',
  error: 'ant-form-item-has-error',
  success: 'ant-form-item-has-success'
};

describe('form-control', () => {
  describe('static status', () => {
    let fixture: ComponentFixture<NzTestStaticFormControlComponent>;
    let testComponent: NzTestStaticFormControlComponent;
    let formItem: DebugElement;
    let formControl: DebugElement;

    beforeEach(() => {
      fixture = TestBed.createComponent(NzTestStaticFormControlComponent);
      testComponent = fixture.componentInstance;
      formItem = fixture.debugElement.query(By.directive(NzFormItemComponent));
      formControl = fixture.debugElement.query(By.directive(NzFormControlComponent));
    });

    it('should className correct', () => {
      expect(formControl.nativeElement.classList).toContain('ant-form-item-control');
    });

    it('should status work', () => {
      const statusList: Array<keyof typeof statusMap> = ['warning', 'validating', 'pending', 'error', 'success'];
      statusList.forEach(status => {
        testComponent.status.set(status);
        fixture.detectChanges();
        expect(formItem.nativeElement.classList).toContain(statusMap[status]);
      });
    });

    it('should get correct form validate animation class', () => {
      expect(formControl.componentInstance.nzValidateAnimationEnter()).toBe('ant-form-validate_animation-enter');
      expect(formControl.componentInstance.nzValidateAnimationLeave()).toBe('ant-form-validate_animation-leave');
    });
  });

  describe('reactive status', () => {
    let fixture: ComponentFixture<NzTestReactiveFormControlComponent>;
    let formGroup: FormGroup<{
      input: FormControl<string | null>;
      input2: FormControl<string | null>;
      input3: FormControl<string | null>;
    }>;
    let formItems: DebugElement[];
    let formControls: DebugElement[];

    beforeEach(() => {
      fixture = TestBed.createComponent(NzTestReactiveFormControlComponent);
      formGroup = fixture.componentInstance.formGroup;
      formItems = fixture.debugElement.queryAll(By.directive(NzFormItemComponent));
      formControls = fixture.debugElement.queryAll(By.directive(NzFormControlComponent));
    });

    it('should init status correct', () => {
      expect(formItems[0].nativeElement.classList).toContain('ant-form-item');
      expect(formItems[1].nativeElement.classList).toContain('ant-form-item');
      expect(formControls[0].nativeElement.classList).toContain('ant-form-item-control');
      expect(formControls[1].nativeElement.classList).toContain('ant-form-item-control');
    });

    it('should valid work', () => {
      formGroup.get('input')!.markAsDirty();
      formGroup.get('input2')!.markAsDirty();
      formGroup.get('input')!.setValue('123');
      formGroup.get('input2')!.setValue('123');
      formGroup.get('input')!.updateValueAndValidity();
      formGroup.get('input2')!.updateValueAndValidity();

      fixture.detectChanges();

      expect(formItems[0].nativeElement.classList).toContain(statusMap.success);
      expect(formItems[1].nativeElement.classList).toContain(statusMap.success);
    });

    it('should invalid work', () => {
      formGroup.get('input')!.markAsDirty();
      formGroup.get('input2')!.markAsDirty();
      formGroup.get('input')!.setValue('');
      formGroup.get('input2')!.setValue('');
      formGroup.get('input')!.updateValueAndValidity();
      formGroup.get('input2')!.updateValueAndValidity();

      fixture.detectChanges();

      expect(formItems[0].nativeElement.classList).toContain(statusMap.error);
      expect(formItems[1].nativeElement.classList).toContain(statusMap.error);
    });

    it('should dirty work', () => {
      formGroup.get('input')!.markAsDirty();
      formGroup.get('input2')!.markAsDirty();
      formGroup.get('input')!.updateValueAndValidity();
      formGroup.get('input2')!.updateValueAndValidity();

      fixture.detectChanges();

      expect(formItems[0].nativeElement.classList).toContain(statusMap.error);
      expect(formItems[1].nativeElement.classList).toContain(statusMap.error);

      formGroup.get('input')!.markAsPristine();
      formGroup.get('input2')!.markAsPristine();
      formGroup.get('input')!.updateValueAndValidity();
      formGroup.get('input2')!.updateValueAndValidity();

      fixture.detectChanges();

      expect(formItems[0].nativeElement.classList).not.toContain(statusMap.error);
      expect(formItems[1].nativeElement.classList).not.toContain(statusMap.error);
    });

    it('should pending work', () => {
      formGroup.get('input')!.markAsPending();
      formGroup.get('input2')!.markAsPending();
      formGroup.get('input')!.updateValueAndValidity();
      formGroup.get('input2')!.updateValueAndValidity();

      fixture.detectChanges();

      expect(formItems[0].nativeElement.classList).not.toContain(statusMap.error);
      expect(formItems[1].nativeElement.classList).not.toContain(statusMap.error);
    });
  });

  describe('reactive init status', () => {
    let fixture: ComponentFixture<NzTestReactiveFormControlInitStatusComponent>;
    let testComponent: NzTestReactiveFormControlInitStatusComponent;
    let formItem: DebugElement;

    beforeEach(() => {
      fixture = TestBed.createComponent(NzTestReactiveFormControlInitStatusComponent);
      fixture.detectChanges();
      testComponent = fixture.componentInstance;
      formItem = fixture.debugElement.query(By.directive(NzFormItemComponent));
    });

    it('should init status correct', () => {
      expect(formItem.nativeElement.classList).toContain(statusMap.error);
    });

    it('should warning status work', () => {
      testComponent.formGroup.get('input')!.setErrors({ warning: true });
      fixture.detectChanges();

      expect(formItem.nativeElement.classList).toContain(statusMap.warning);
    });
  });

  describe('auto tips', () => {
    let fixture: ComponentFixture<NzTestReactiveFormAutoTipsComponent>;
    let testComponent: NzTestReactiveFormAutoTipsComponent;
    let formGroup: FormGroup<{
      username: FormControl<string | null>;
      mobile: FormControl<string | null>;
      email: FormControl<string | null>;
      password: FormControl<string | null>;
      confirmPassword: FormControl<string | null>;
    }>;
    let formControls: DebugElement[];

    beforeEach(() => {
      TestBed.configureTestingModule({
        providers: [provideNzNoAnimation()]
      });

      fixture = TestBed.createComponent(NzTestReactiveFormAutoTipsComponent);
      testComponent = fixture.componentInstance;
      formGroup = testComponent.formGroup;
      formControls = fixture.debugElement.queryAll(By.directive(NzFormControlComponent));
    });

    it('should default work ', () => {
      formGroup.get('username')!.markAsDirty();
      formGroup.get('mobile')!.markAsDirty();
      formGroup.get('email')!.markAsDirty();
      formGroup.get('password')!.markAsDirty();
      formGroup.get('confirmPassword')!.markAsDirty();
      formGroup.get('username')!.updateValueAndValidity();
      formGroup.get('mobile')!.updateValueAndValidity();
      formGroup.get('email')!.updateValueAndValidity();
      formGroup.get('password')!.updateValueAndValidity();
      formGroup.get('confirmPassword')!.updateValueAndValidity();

      fixture.detectChanges();

      expect(formControls[0].nativeElement.querySelector('.ant-form-item-explain').textContent).toEqual('必填项');
      expect(formControls[1].nativeElement.querySelector('.ant-form-item-explain').textContent).toEqual('必填项');
      expect(formControls[2].nativeElement.querySelector('.ant-form-item-explain').textContent).toEqual(
        '请输入邮箱/Input is required'
      );
      expect(formControls[3].nativeElement.querySelector('.ant-form-item-explain').textContent).toEqual('必填项');

      fixture.detectChanges();

      formGroup.get('username')!.setValue('12345');
      formGroup.get('mobile')!.setValue('12345');
      formGroup.get('email')!.setValue('12345');

      fixture.detectChanges();

      expect(formControls[0].nativeElement.querySelector('.ant-form-item-explain').textContent).toEqual(`最小长度为 6`);
      expect(formControls[1].nativeElement.querySelector('.ant-form-item-explain').textContent).toEqual(
        '手机号码格式不正确'
      );
      expect(formControls[2].nativeElement.querySelector('.ant-form-item-explain').textContent).toEqual(
        '请输入正确的邮箱'
      );

      fixture.detectChanges();

      testComponent.formAutoTips.set({
        'zh-cn': {
          required: '请输入',
          email: '邮箱格式不正确'
        },
        en: {
          required: 'Input is required',
          email: 'The input is not valid email'
        }
      });
      fixture.detectChanges();

      formGroup.get('username')!.setValue('');
      formGroup.get('mobile')!.setValue('');
      formGroup.get('email')!.setValue('');

      fixture.detectChanges();

      expect(formControls[0].nativeElement.querySelector('.ant-form-item-explain').textContent).toEqual('请输入');
      expect(formControls[1].nativeElement.querySelector('.ant-form-item-explain').textContent).toEqual('请输入');
      expect(formControls[2].nativeElement.querySelector('.ant-form-item-explain').textContent).toEqual(
        '请输入邮箱/Input is required'
      );
      expect(formControls[3].nativeElement.querySelector('.ant-form-item-explain').textContent).toEqual('请输入');

      fixture.detectChanges();

      testComponent.showConfirmPassword.set(true);
      fixture.detectChanges();

      formGroup.get('username')!.setValue('');
      formGroup.get('mobile')!.setValue('');
      formGroup.get('email')!.setValue('');
      fixture.detectChanges();

      formControls = fixture.debugElement.queryAll(By.directive(NzFormControlComponent));

      expect(formControls[0].nativeElement.querySelector('.ant-form-item-explain').textContent).toEqual('请输入');
      expect(formControls[1].nativeElement.querySelector('.ant-form-item-explain').textContent).toEqual('请输入');
      expect(formControls[2].nativeElement.querySelector('.ant-form-item-explain').textContent).toEqual(
        '请输入邮箱/Input is required'
      );
      expect(formControls[3].nativeElement.querySelector('.ant-form-item-explain').textContent).toEqual('请输入');
      expect(formControls[4].nativeElement.querySelector('.ant-form-item-explain').textContent).toEqual('请输入');
    });

    it('should i18n work ', () => {
      formGroup.get('username')!.markAsDirty();
      formGroup.get('mobile')!.markAsDirty();
      formGroup.get('email')!.markAsDirty();
      formGroup.get('username')!.updateValueAndValidity();
      formGroup.get('mobile')!.updateValueAndValidity();
      formGroup.get('email')!.updateValueAndValidity();

      fixture.detectChanges();

      testComponent.i18n.setLocale(en_US);
      fixture.detectChanges();

      formGroup.get('username')!.setValue('');
      formGroup.get('mobile')!.setValue('');
      formGroup.get('email')!.setValue('');
      fixture.detectChanges();

      expect(formControls[0].nativeElement.querySelector('.ant-form-item-explain').textContent).toEqual(
        'Input is required'
      );
      expect(formControls[1].nativeElement.querySelector('.ant-form-item-explain').textContent).toEqual(
        'Input is required'
      );
      expect(formControls[2].nativeElement.querySelector('.ant-form-item-explain').textContent).toEqual(
        '请输入邮箱/Input is required'
      );

      formGroup.get('username')!.setValue('12345');
      formGroup.get('mobile')!.setValue('12345');
      formGroup.get('email')!.setValue('12345');

      fixture.detectChanges();

      expect(formControls[0].nativeElement.querySelector('.ant-form-item-explain').textContent).toEqual(
        `MinLength is 6`
      );
      expect(formControls[1].nativeElement.querySelector('.ant-form-item-explain').textContent).toEqual(
        'Mobile phone number is not valid'
      );
      expect(formControls[2].nativeElement.querySelector('.ant-form-item-explain').textContent).toEqual(
        'Please input valid email'
      );
    });

    it('should nzDisableAutoTips work ', async () => {
      formGroup.get('username')!.markAsDirty();
      formGroup.get('mobile')!.markAsDirty();
      formGroup.get('email')!.markAsDirty();
      formGroup.get('password')!.markAsDirty();
      formGroup.get('username')!.updateValueAndValidity();
      formGroup.get('mobile')!.updateValueAndValidity();
      formGroup.get('email')!.updateValueAndValidity();
      formGroup.get('password')!.updateValueAndValidity();

      fixture.detectChanges();

      testComponent.passwordDisableAutoTips.set(true);
      fixture.detectChanges();

      formGroup.get('password')!.updateValueAndValidity();
      fixture.detectChanges();

      expect(formControls[3].nativeElement.querySelector('.ant-form-item-explain').textContent).toEqual(
        'Please input your password!'
      );

      testComponent.formDisableAutoTips.set(true);
      fixture.detectChanges();

      formGroup.get('username')!.setValue('12345');
      formGroup.get('mobile')!.setValue('12345');
      formGroup.get('email')!.setValue('12345');
      fixture.detectChanges();
      await nextAnimationFrame();
      await fixture.whenStable();
      fixture.detectChanges();

      expect(formControls[0].nativeElement.querySelector('.ant-form-item-explain')).toBeNull();
      expect(formControls[1].nativeElement.querySelector('.ant-form-item-explain')).toBeNull();
      expect(formControls[2].nativeElement.querySelector('.ant-form-item-explain')).toBeNull();
    });

    it('should nzErrorTip change work', () => {
      testComponent.passwordDisableAutoTips.set(true);

      formGroup.get('password')!.markAsDirty();
      formGroup.get('password')!.updateValueAndValidity();

      fixture.detectChanges();

      expect(formControls[3].nativeElement.querySelector('.ant-form-item-explain').textContent).toEqual(
        'Please input your password!'
      );

      const passwordErrorTip = '请输入密码';
      testComponent.passwordErrorTip.set(passwordErrorTip);
      fixture.detectChanges();

      expect(formControls[3].nativeElement.querySelector('.ant-form-item-explain').textContent).toEqual(
        passwordErrorTip
      );
    });
  });

  describe('NoopAnimations', () => {
    let fixture: ComponentFixture<NzTestNoopAnimationsFormControlComponent>;
    let formGroup: FormGroup<{ input: FormControl<string | null> }>;
    let formControl: DebugElement;

    beforeEach(() => {
      TestBed.configureTestingModule({
        providers: [provideNzNoAnimation()]
      });
      fixture = TestBed.createComponent(NzTestNoopAnimationsFormControlComponent);
      formGroup = fixture.componentInstance.formGroup;
      formControl = fixture.debugElement.query(By.directive(NzFormControlComponent));
    });

    it('should call animationComplete immediately when animations are disabled', () => {
      formGroup.get('input')!.markAsDirty();
      formGroup.get('input')!.updateValueAndValidity();
      fixture.detectChanges();

      expect(formControl.nativeElement.querySelector('.ant-form-item-explain')).not.toBeNull();

      const mockEvent: AnimationCallbackEvent = {
        target: formControl.nativeElement.querySelector('.ant-form-item-explain'),
        animationComplete: vi.fn()
      };

      formControl.componentInstance.onAnimationLeave(mockEvent);

      expect(mockEvent.animationComplete).toHaveBeenCalled();
    });

    it('should return nz-animate-disabled class when animations are disabled', () => {
      expect(formControl.componentInstance.nzValidateAnimationEnter()).toBe('nz-animate-disabled');
      expect(formControl.componentInstance.nzValidateAnimationLeave()).toBe('nz-animate-disabled');
    });
  });

  // https://github.com/NG-ZORRO/ng-zorro-antd/issues/9714
  describe('signal forms', () => {
    let fixture: ComponentFixture<NzTestSignalFormControlComponent>;
    let testComponent: NzTestSignalFormControlComponent;
    let formItem: DebugElement;
    let formControl: DebugElement;

    beforeEach(() => {
      fixture = TestBed.createComponent(NzTestSignalFormControlComponent);
      testComponent = fixture.componentInstance;
      formItem = fixture.debugElement.query(By.directive(NzFormItemComponent));
      formControl = fixture.debugElement.query(By.directive(NzFormControlComponent));
      fixture.detectChanges();
    });

    it('should not show error before the field is touched', () => {
      expect(formItem.nativeElement.classList).not.toContain(statusMap.error);
      expect(formControl.nativeElement.querySelector('.ant-form-item-explain')).toBeNull();
    });

    it('should display the error tip once the invalid field is touched', () => {
      testComponent.userForm.name().markAsTouched();
      fixture.detectChanges();

      expect(formItem.nativeElement.classList).toContain(statusMap.error);
      expect(formControl.nativeElement.querySelector('.ant-form-item-explain').textContent).toContain(
        'Name is required!'
      );
    });

    it('should clear the error once the field becomes valid', () => {
      testComponent.userForm.name().markAsTouched();
      fixture.detectChanges();
      expect(formItem.nativeElement.classList).toContain(statusMap.error);

      testComponent.model.set({ name: 'NG-ZORRO' });
      fixture.detectChanges();

      expect(formItem.nativeElement.classList).not.toContain(statusMap.error);
      expect(formItem.nativeElement.classList).toContain(statusMap.success);
    });

    it('should follow the bound field without replacing the control', () => {
      const replaceFixture = TestBed.createComponent(NzTestReplaceSignalFieldComponent);
      const { userForm, showEmail } = replaceFixture.componentInstance;
      replaceFixture.detectChanges();
      const control: NzFormControlComponent = replaceFixture.debugElement.query(
        By.directive(NzFormControlComponent)
      ).componentInstance;
      const validateControl = control.validateControl;

      userForm.email().markAsTouched();
      showEmail.set(true);
      replaceFixture.detectChanges();
      expect(control.status).toBe('error');

      showEmail.set(false);
      replaceFixture.detectChanges();
      expect(control.status).toBe('');
      expect(control.validateControl).toBe(validateControl);
    });
  });

  // https://github.com/NG-ZORRO/ng-zorro-antd/issues/7271
  describe('replace control', () => {
    function setDirtyValue(control: FormControl<string | null>, value: string): void {
      control.markAsDirty();
      control.setValue(value);
    }

    function isObserved(control: AbstractControl): boolean {
      return (control.statusChanges as Subject<NzSafeAny>).observed;
    }

    /** Components are `OnPush` by default, so mark the view to make sure that it is checked again */
    function checkAgain<T>(fixture: ComponentFixture<T>): void {
      fixture.debugElement.injector.get(ChangeDetectorRef).markForCheck();
      fixture.detectChanges();
    }

    function getFormControl<T>(fixture: ComponentFixture<T>): NzFormControlComponent {
      return fixture.debugElement.query(By.directive(NzFormControlComponent)).componentInstance;
    }

    async function expectStatus<T>(fixture: ComponentFixture<T>, status: 'error' | 'success' | null): Promise<void> {
      // The tip is removed asynchronously
      await nextAnimationFrame();
      await fixture.whenStable();
      const formItems = fixture.debugElement.queryAll(By.directive(NzFormItemComponent));
      expect(formItems.length).toBeGreaterThan(0);
      formItems.forEach(({ nativeElement }) => {
        expect(nativeElement.classList.contains(statusMap.error)).toBe(status === 'error');
        expect(nativeElement.classList.contains(statusMap.success)).toBe(status === 'success');
        expect(nativeElement.querySelector('.ant-form-item-explain')?.textContent.trim()).toBe(
          status === 'error' ? 'Name is required!' : undefined
        );
      });
    }

    beforeEach(() => {
      TestBed.configureTestingModule({
        providers: [provideNzNoAnimation()]
      });
    });

    it('should show the error of the new control when `formGroup` is replaced', async () => {
      const fixture = TestBed.createComponent(NzTestReplaceFormGroupComponent);
      const { formGroup } = fixture.componentInstance;
      fixture.detectChanges();

      setDirtyValue(formGroup().controls.name, '');
      fixture.detectChanges();
      await expectStatus(fixture, 'error');

      setDirtyValue(formGroup().controls.name, 'NG-ZORRO');
      fixture.detectChanges();
      await expectStatus(fixture, 'success');

      formGroup.set(createFormGroup());
      fixture.detectChanges();
      setDirtyValue(formGroup().controls.name, '');
      fixture.detectChanges();
      await expectStatus(fixture, 'error');
    });

    it('should clear the error of the old control when `formGroup` is replaced', async () => {
      const fixture = TestBed.createComponent(NzTestReplaceFormGroupComponent);
      const { formGroup } = fixture.componentInstance;
      fixture.detectChanges();
      setDirtyValue(formGroup().controls.name, '');
      fixture.detectChanges();
      await expectStatus(fixture, 'error');

      formGroup.set(createFormGroup());
      fixture.detectChanges();
      await expectStatus(fixture, null);
    });

    it('should only watch the current control when `formGroup` is replaced several times', async () => {
      const fixture = TestBed.createComponent(NzTestReplaceFormGroupComponent);
      const { formGroup } = fixture.componentInstance;
      const first = formGroup();
      const second = createFormGroup();
      const third = createFormGroup();
      const controls = [first, second, third].map(group => group.controls.name);
      fixture.detectChanges();

      for (const group of [second, third, first]) {
        formGroup.set(group);
        fixture.detectChanges();
        expect(controls.map(isObserved)).toEqual(controls.map(control => control === group.controls.name));

        setDirtyValue(group.controls.name, 'NG-ZORRO');
        controls.filter(control => control !== group.controls.name).forEach(control => setDirtyValue(control, ''));
        fixture.detectChanges();
        await expectStatus(fixture, 'success');
      }

      fixture.destroy();
      expect(controls.some(isObserved)).toBe(false);
    });

    it('should show the error of the new control when `formControl` is replaced', async () => {
      const fixture = TestBed.createComponent(NzTestReplaceFormControlComponent);
      const { formControl } = fixture.componentInstance;
      fixture.detectChanges();

      formControl.set(createFormGroup().controls.name);
      fixture.detectChanges();
      setDirtyValue(formControl(), '');
      fixture.detectChanges();
      await expectStatus(fixture, 'error');
    });

    it('should not throw when `formGroup` is replaced inside control flow blocks', async () => {
      // By default only dirty views are checked for changes, which would hide the error
      TestBed.configureTestingModule({
        providers: [provideCheckNoChangesConfig({ exhaustive: true })]
      });
      const fixture = TestBed.createComponent(NzTestReplaceFormGroupInBlocksComponent);
      const { formGroup } = fixture.componentInstance;
      fixture.detectChanges();
      await expectStatus(fixture, null);

      const invalid = createFormGroup();
      setDirtyValue(invalid.controls.name, '');
      formGroup.set(invalid);
      expect(() => fixture.detectChanges()).not.toThrow();
      await expectStatus(fixture, 'error');

      formGroup.set(createFormGroup());
      expect(() => fixture.detectChanges()).not.toThrow();
      await expectStatus(fixture, null);
    });

    it('should not override the initial `nzValidateStatus` when `formGroup` is replaced', async () => {
      const fixture = TestBed.createComponent(NzTestReplaceFormGroupComponent);
      const { formGroup, status } = fixture.componentInstance;
      status.set('success');
      fixture.detectChanges();

      const invalid = createFormGroup();
      setDirtyValue(invalid.controls.name, '');
      formGroup.set(invalid);
      fixture.detectChanges();
      await expectStatus(fixture, 'success');
    });

    it('should not override `nzValidateStatus` set later when `formGroup` is replaced', async () => {
      const fixture = TestBed.createComponent(NzTestReplaceFormGroupComponent);
      const { formGroup, status } = fixture.componentInstance;
      const invalid = createFormGroup();
      setDirtyValue(invalid.controls.name, '');
      const valid = createFormGroup();
      setDirtyValue(valid.controls.name, 'NG-ZORRO');
      const otherControl = createFormGroup().controls.name;
      setDirtyValue(otherControl, '');

      // Falls back to the projected control
      fixture.detectChanges();
      await expectStatus(fixture, null);

      status.set('success');
      fixture.detectChanges();
      formGroup.set(invalid);
      fixture.detectChanges();
      await expectStatus(fixture, 'success');

      status.set(otherControl);
      fixture.detectChanges();
      formGroup.set(valid);
      fixture.detectChanges();
      await expectStatus(fixture, 'error');
      expect(getFormControl(fixture).validateControl).toBe(otherControl);
    });

    it('should not override `nzValidateStatus` set to the projected control when `formGroup` is replaced', async () => {
      const fixture = TestBed.createComponent(NzTestReplaceFormGroupComponent);
      const { formGroup, status } = fixture.componentInstance;
      const { name } = formGroup().controls;

      // Falls back to the projected control
      fixture.detectChanges();
      expect(getFormControl(fixture).validateControl).toBe(name);

      setDirtyValue(name, '');
      status.set(name);
      fixture.detectChanges();
      await expectStatus(fixture, 'error');

      const valid = createFormGroup();
      valid.controls.name.setValue('Valid');
      formGroup.set(valid);
      fixture.detectChanges();
      await expectStatus(fixture, 'error');
      expect(getFormControl(fixture).validateControl).toBe(name);
    });

    it('should not override `nzValidateStatus` set to a `FormControlName` when `formGroup` is replaced', async () => {
      const fixture = TestBed.createComponent(NzTestReplaceFormGroupWithDirectiveComponent);
      const { formGroup } = fixture.componentInstance;
      const { name } = formGroup().controls;
      setDirtyValue(name, '');
      fixture.detectChanges();
      await expectStatus(fixture, 'error');

      formGroup.set(createFormGroup());
      fixture.detectChanges();
      await expectStatus(fixture, 'error');
      expect(getFormControl(fixture).validateControl).toBe(name);
    });

    it('should not subscribe again when the control is not replaced', () => {
      const fixture = TestBed.createComponent(NzTestReplaceFormGroupComponent);
      const { statusChanges } = fixture.componentInstance.formGroup().controls.name;
      const subscribeSpy = vi.spyOn(statusChanges as Subject<NzSafeAny>, 'subscribe');
      fixture.detectChanges();
      expect(subscribeSpy).toHaveBeenCalledTimes(1);

      for (let i = 0; i < 3; i++) {
        checkAgain(fixture);
      }
      expect(subscribeSpy).toHaveBeenCalledTimes(1);
    });

    it('should keep watching the `NgModel` instance', async () => {
      const fixture = TestBed.createComponent(NzTestNgModelFormControlComponent);
      await fixture.whenStable();
      const ngModel = fixture.debugElement.query(By.directive(NgModel)).injector.get(NgModel);
      expect(getFormControl(fixture).validateControl).toBe(ngModel);

      ngModel.control.markAsDirty();
      ngModel.control.setValue('');
      fixture.detectChanges();
      await expectStatus(fixture, 'error');

      for (let i = 0; i < 3; i++) {
        checkAgain(fixture);
        expect(getFormControl(fixture).validateControl).toBe(ngModel);
      }
      await expectStatus(fixture, 'error');
      const { tipContexts } = fixture.componentInstance;
      expect(tipContexts.size).toBe(1);
      expect(tipContexts.has(ngModel)).toBe(true);
    });
  });
});

@Component({
  imports: [NzFormModule],
  template: `
    <nz-form-item>
      <nz-form-control [nzHasFeedback]="hasFeedback()" [nzValidateStatus]="status()" />
    </nz-form-item>
  `
})
export class NzTestStaticFormControlComponent {
  readonly hasFeedback = signal(false);
  readonly status = signal<'success' | 'warning' | 'validating' | 'pending' | 'error'>('success');
}

@Component({
  imports: [ReactiveFormsModule, NzFormModule],
  template: `
    <form [formGroup]="formGroup">
      <nz-form-item>
        <nz-form-control>
          <input formControlName="input" />
        </nz-form-control>
      </nz-form-item>
      <nz-form-item>
        <nz-form-control [nzValidateStatus]="validateStatus">
          <input formControlName="input3" />
        </nz-form-control>
      </nz-form-item>
      <nz-form-control>
        <input formControlName="input2" />
      </nz-form-control>
    </form>
  `
})
export class NzTestReactiveFormControlComponent {
  private readonly formBuilder = inject(FormBuilder);

  formGroup = this.formBuilder.group({
    input: this.formBuilder.control('', [Validators.required]),
    input2: this.formBuilder.control('', [Validators.required]),
    input3: this.formBuilder.control('', [Validators.required])
  });
  validateStatus = this.formGroup.controls.input2;
}

/** https://github.com/NG-ZORRO/ng-zorro-antd/issues/1170 **/
@Component({
  imports: [ReactiveFormsModule, NzFormModule],
  template: `
    <form [formGroup]="formGroup">
      <nz-form-item>
        <nz-form-control>
          <input formControlName="input" />
        </nz-form-control>
      </nz-form-item>
    </form>
  `
})
export class NzTestReactiveFormControlInitStatusComponent {
  private readonly formBuilder = inject(FormBuilder);
  formGroup = this.formBuilder.group({
    input: ['', [Validators.required]]
  });

  constructor() {
    this.formGroup.controls.input.markAsDirty();
  }
}

@Component({
  imports: [ReactiveFormsModule, NzFormModule, NzInputModule],
  template: `
    <form [formGroup]="formGroup" nz-form [nzAutoTips]="formAutoTips()" [nzDisableAutoTips]="formDisableAutoTips()">
      <nz-form-item>
        <nz-form-control #control>
          <input nz-input formControlName="username" />
        </nz-form-control>
      </nz-form-item>
      <nz-form-item>
        <nz-form-control>
          <input nz-input formControlName="mobile" />
        </nz-form-control>
      </nz-form-item>
      <nz-form-item>
        <nz-form-control [nzAutoTips]="emailAutoTips">
          <input nz-input formControlName="email" type="email" />
        </nz-form-control>
      </nz-form-item>
      <nz-form-item>
        <nz-form-control [nzDisableAutoTips]="passwordDisableAutoTips()" [nzErrorTip]="passwordErrorTip()">
          <input nz-input type="password" formControlName="password" />
        </nz-form-control>
      </nz-form-item>
      @if (showConfirmPassword()) {
        <nz-form-item>
          <nz-form-control>
            <input nz-input type="password" formControlName="confirmPassword" />
          </nz-form-control>
        </nz-form-item>
      }
    </form>
  `
})
export class NzTestReactiveFormAutoTipsComponent {
  private readonly formBuilder = inject(FormBuilder);
  public readonly i18n = inject(NzI18nService);

  formGroup = this.formBuilder.group({
    username: this.formBuilder.control('', [MyValidators.required, MyValidators.minLength(6)]),
    mobile: this.formBuilder.control('', [MyValidators.required, MyValidators.mobile]),
    email: this.formBuilder.control('', [MyValidators.required, MyValidators.email]),
    password: this.formBuilder.control('', [MyValidators.required]),
    confirmPassword: this.formBuilder.control('', [MyValidators.required])
  });

  readonly showConfirmPassword = signal(false);
  readonly formDisableAutoTips = signal(false);
  readonly passwordDisableAutoTips = signal(false);
  readonly passwordErrorTip = signal('Please input your password!');
  readonly formAutoTips = signal({
    'zh-cn': {
      required: '必填项',
      email: '邮箱格式不正确'
    },
    en: {
      required: 'Input is required',
      email: 'The input is not valid email'
    }
  });
  emailAutoTips = {
    'zh-cn': {
      email: '请输入正确的邮箱'
    },
    en: {
      email: 'Please input valid email'
    },
    default: {
      required: '请输入邮箱/Input is required'
    }
  };
}

export type MyErrorsOptions = { 'zh-cn': string; en: string } & Record<string, NzSafeAny>;
export type MyValidationErrors = Record<string, MyErrorsOptions>;

export class MyValidators extends Validators {
  static override minLength(minLength: number): ValidatorFn {
    return (control: AbstractControl): MyValidationErrors | null => {
      if (Validators.minLength(minLength)(control) === null) {
        return null;
      }
      return { minlength: { 'zh-cn': `最小长度为 ${minLength}`, en: `MinLength is ${minLength}` } };
    };
  }

  static mobile(control: AbstractControl): MyValidationErrors | null {
    const value = control.value;

    if (isEmptyInputValue(value) || isMobile(value)) {
      return null;
    }

    return { mobile: { 'zh-cn': `手机号码格式不正确`, en: `Mobile phone number is not valid` } };
  }
}

function isEmptyInputValue(value: NzSafeAny): boolean {
  return value == null || value.length === 0;
}

function isMobile(value: string): boolean {
  return typeof value === 'string' && /(^1\d{10}$)/.test(value);
}

@Component({
  imports: [ReactiveFormsModule, NzFormModule],
  template: `
    <form [formGroup]="formGroup">
      <nz-form-item>
        <nz-form-control nzErrorTip="This field is required">
          <input formControlName="input" />
        </nz-form-control>
      </nz-form-item>
    </form>
  `
})
export class NzTestNoopAnimationsFormControlComponent {
  private readonly formBuilder = inject(FormBuilder);
  formGroup = this.formBuilder.group({
    input: this.formBuilder.control('', [Validators.required])
  });
}

@Component({
  imports: [NzFormModule, NzInputModule, FormField],
  template: `
    <form nz-form>
      <nz-form-item>
        <nz-form-control nzErrorTip="Name is required!">
          <input nz-input [formField]="userForm.name" />
        </nz-form-control>
      </nz-form-item>
    </form>
  `
})
export class NzTestSignalFormControlComponent {
  readonly model = signal({ name: '' });
  readonly userForm = form(this.model, path => {
    required(path.name, { message: 'Name is required!' });
  });
}

@Component({
  imports: [NzFormModule, FormField],
  template: `
    <nz-form-item>
      <nz-form-control>
        <input [formField]="showEmail() ? userForm.email : userForm.name" />
      </nz-form-control>
    </nz-form-item>
  `
})
export class NzTestReplaceSignalFieldComponent {
  readonly showEmail = signal(false);
  readonly userForm = form(signal({ name: '', email: '' }), path => {
    required(path.name);
    required(path.email);
  });
}

function createFormGroup(): FormGroup<{ name: FormControl<string | null> }> {
  return new FormGroup({ name: new FormControl('', Validators.required) });
}

@Component({
  imports: [ReactiveFormsModule, NzFormModule],
  template: `
    <form [formGroup]="formGroup()">
      <nz-form-item>
        <nz-form-control nzErrorTip="Name is required!" [nzValidateStatus]="status()">
          <input formControlName="name" />
        </nz-form-control>
      </nz-form-item>
    </form>
  `
})
export class NzTestReplaceFormGroupComponent {
  readonly formGroup = signal(createFormGroup());
  readonly status = signal<string | AbstractControl>('');
}

@Component({
  imports: [ReactiveFormsModule, NzFormModule],
  template: `
    <nz-form-item>
      <nz-form-control nzErrorTip="Name is required!">
        <input [formControl]="formControl()" />
      </nz-form-control>
    </nz-form-item>
  `
})
export class NzTestReplaceFormControlComponent {
  readonly formControl = signal(createFormGroup().controls.name);
}

@Component({
  imports: [ReactiveFormsModule, NzFormModule],
  template: `
    <form [formGroup]="formGroup()">
      @if (true) {
        <nz-form-item>
          <nz-form-control nzErrorTip="Name is required!">
            <input formControlName="name" />
          </nz-form-control>
        </nz-form-item>
      }
      @for (item of [0, 1]; track item) {
        <nz-form-item>
          @if (true) {
            <nz-form-control nzErrorTip="Name is required!">
              <input formControlName="name" />
            </nz-form-control>
          }
        </nz-form-item>
      }
    </form>
  `
})
export class NzTestReplaceFormGroupInBlocksComponent {
  readonly formGroup = signal(createFormGroup());
}

@Component({
  imports: [ReactiveFormsModule, NzFormModule],
  template: `
    <form [formGroup]="formGroup()">
      <nz-form-item>
        <nz-form-control nzErrorTip="Name is required!" [nzValidateStatus]="directive()">
          <input formControlName="name" />
        </nz-form-control>
      </nz-form-item>
    </form>
  `
})
export class NzTestReplaceFormGroupWithDirectiveComponent {
  readonly formGroup = signal(createFormGroup());
  // Its `control` is not available yet when `nzValidateStatus` is set for the first time
  readonly directive = viewChild.required(FormControlName);
}

@Component({
  imports: [FormsModule, NzFormModule],
  template: `
    <nz-form-item>
      <nz-form-control [nzErrorTip]="errorTip">
        <input required ngModel="NG-ZORRO" />
        <ng-template #errorTip let-control>{{ getTip(control) }}</ng-template>
      </nz-form-control>
    </nz-form-item>
  `
})
export class NzTestNgModelFormControlComponent {
  readonly tipContexts = new Set<AbstractControl | NgModel>();

  getTip(control: AbstractControl | NgModel): string {
    this.tipContexts.add(control);
    return 'Name is required!';
  }
}
