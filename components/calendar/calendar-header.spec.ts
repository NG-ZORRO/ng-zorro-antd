/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { registerLocaleData } from '@angular/common';
import zh from '@angular/common/locales/zh';
import { Component, signal, TemplateRef, ViewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NgModel } from '@angular/forms';
import { By } from '@angular/platform-browser';

import { enUS, zhCN } from 'date-fns/locale';

import { provideNzNoAnimation } from 'ng-zorro-antd/core/animation';
import { updateNonSignalsInput } from 'ng-zorro-antd/core/testing';
import { CandyDate, NzDateAdapter } from 'ng-zorro-antd/core/time';
import { NzSafeAny } from 'ng-zorro-antd/core/types';

import { NzCalendarHeaderComponent, NzCalendarHeaderComponent as CalendarHeader } from './calendar-header.component';
import { NzRadioGroupComponent as RadioGroup } from '../radio/index';
import { NzSelectComponent as Select } from '../select/select.component';

registerLocaleData(zh);

describe('calendar Header', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideNzNoAnimation()]
    });
  });

  describe('mode', () => {
    let fixture: ComponentFixture<NzTestCalendarHeaderModeComponent>;
    let component: NzTestCalendarHeaderModeComponent;

    beforeEach(() => {
      fixture = TestBed.createComponent(NzTestCalendarHeaderModeComponent);
      component = fixture.componentInstance;
    });

    it('should be month by default', () => {
      fixture.detectChanges();

      const modeNgModel = fixture.debugElement
        .queryAll(By.directive(CalendarHeader))[0]
        .query(By.directive(RadioGroup))
        .injector.get(NgModel);
      expect(modeNgModel.model).toBe('month');
    });

    it('should update mode passed in', () => {
      component.mode.set('year');

      fixture.detectChanges();

      const modeNgModel = fixture.debugElement
        .queryAll(By.directive(CalendarHeader))[1]
        .query(By.directive(RadioGroup))
        .injector.get(NgModel);
      expect(modeNgModel.model).toBe('year');
    });

    it('should emit change event for mode selection', () => {
      fixture.detectChanges();

      const modeNgModel = fixture.debugElement
        .queryAll(By.directive(CalendarHeader))[1]
        .query(By.directive(RadioGroup))
        .injector.get(NgModel);
      modeNgModel.viewToModelUpdate('year');

      fixture.detectChanges();

      expect(component.mode()).toBe('year');
    });
  });

  describe('fullscreen', () => {
    let fixture: ComponentFixture<NzTestCalendarHeaderFullscreenComponent>;
    let component: NzTestCalendarHeaderFullscreenComponent;

    beforeEach(() => {
      fixture = TestBed.createComponent(NzTestCalendarHeaderFullscreenComponent);
      component = fixture.componentInstance;
    });

    it('should be true by default', () => {
      fixture.detectChanges();

      const header = fixture.debugElement.queryAll(By.directive(CalendarHeader))[0];
      const [yearSelect, monthSelect] = header.queryAll(By.directive(Select)).map(x => x.injector.get(Select));
      const modeRadioGroup = header.query(By.directive(RadioGroup)).injector.get(RadioGroup);

      expect(yearSelect.nzSize).not.toBe('small');
      expect(monthSelect.nzSize).not.toBe('small');
      expect(modeRadioGroup.nzSize).not.toBe('small');
    });

    it('should use small size when not in fullscreen', () => {
      component.fullscreen.set(false);

      fixture.detectChanges();

      const header = fixture.debugElement.queryAll(By.directive(CalendarHeader))[1];
      const [yearSelect, monthSelect] = header.queryAll(By.directive(Select)).map(x => x.injector.get(Select));
      const modeRadioGroup = header.query(By.directive(RadioGroup)).injector.get(RadioGroup);

      expect(yearSelect.nzSize).toBe('small');
      expect(monthSelect.nzSize).toBe('small');
      expect(modeRadioGroup.nzSize).toBe('small');
    });
  });

  describe('activeDate', () => {
    let fixture: ComponentFixture<NzTestCalendarHeaderActiveDateComponent>;

    beforeEach(() => {
      fixture = TestBed.createComponent(NzTestCalendarHeaderActiveDateComponent);
    });

    it('should be now by default', () => {
      const now = new Date();

      fixture.detectChanges();

      const header = fixture.debugElement.queryAll(By.directive(CalendarHeader))[0];
      const [yearModel, monthModel] = header.queryAll(By.directive(Select)).map(x => x.injector.get(NgModel));

      expect(yearModel.model).toBe(now.getFullYear());
      expect(monthModel.model).toBe(now.getMonth());
    });

    it('should update model binding to passed date', () => {
      fixture.detectChanges();

      const header = fixture.debugElement.queryAll(By.directive(CalendarHeader))[1];
      const [yearModel, monthModel] = header.queryAll(By.directive(Select)).map(x => x.injector.get(NgModel));

      expect(yearModel.model).toBe(2001);
      expect(monthModel.model).toBe(1);
      const headerComponent = header.injector.get(NzCalendarHeaderComponent);
      expect(headerComponent.years[0].value).toBe(1991);
    });

    it('should update the displayed month when date adapter locale changes', async () => {
      await fixture.whenStable();

      const element: HTMLElement = fixture.nativeElement;
      const selectedMonth = (): string | undefined =>
        element
          .querySelectorAll('.ant-picker-calendar-month-select .ant-select-selection-item')[1]
          ?.textContent?.trim();
      const adapter = TestBed.inject(NzDateAdapter);

      expect(selectedMonth()).toBe('Feb');

      adapter.setLocale(zhCN);
      await fixture.whenStable();

      expect(selectedMonth()).toBe('2月');

      adapter.setLocale(enUS);
      await fixture.whenStable();

      expect(selectedMonth()).toBe('Feb');
    });
  });

  describe('changes', () => {
    let fixture: ComponentFixture<NzTestCalendarHeaderChangesComponent>;
    let component: NzTestCalendarHeaderChangesComponent;

    beforeEach(() => {
      fixture = TestBed.createComponent(NzTestCalendarHeaderChangesComponent);
      component = fixture.componentInstance;
    });

    it('should emit yearChange when year changed', async () => {
      await updateNonSignalsInput(fixture);
      fixture.detectChanges();

      const header = fixture.debugElement.queryAll(By.directive(CalendarHeader))[0];
      const [yearModel] = header.queryAll(By.directive(Select)).map(x => x.injector.get(NgModel));

      yearModel.viewToModelUpdate(2010);

      fixture.detectChanges();

      expect(component.year()).toBe(2010);
    });

    it('should emit monthChange when month changed', () => {
      fixture.detectChanges();
      const header = fixture.debugElement.queryAll(By.directive(CalendarHeader))[0];
      const monthModel = header.queryAll(By.directive(Select)).map(x => x.injector.get(NgModel))[1];

      monthModel.viewToModelUpdate(2);

      fixture.detectChanges();

      expect(component.month()).toBe(2);
    });

    it('should update years when change year', () => {
      const header = fixture.debugElement.queryAll(By.directive(CalendarHeader))[0];
      const headerComponent = header.injector.get(NzCalendarHeaderComponent);
      headerComponent.updateYear(2010);
      expect(headerComponent.years[0].value).toBe(2000);
    });
  });

  describe('custom Header', () => {
    let fixture: ComponentFixture<NzTestCalendarHeaderChangesComponent>;

    beforeEach(() => {
      fixture = TestBed.createComponent(NzTestCalendarHeaderChangesComponent);
    });

    it('should have the default header if custom header is not passed', async () => {
      fixture.componentInstance.customHeader.set(undefined);
      await updateNonSignalsInput(fixture);
      fixture.detectChanges();

      const defaultHeader = fixture.debugElement.query(By.css('.ant-picker-calendar-header'));
      expect(defaultHeader).toBeTruthy();

      fixture.componentInstance.customHeader.set(fixture.componentInstance.customHeaderElement);
      await updateNonSignalsInput(fixture);
      fixture.detectChanges();

      const defaultHeader2 = fixture.debugElement.query(By.css('.ant-picker-calendar-header'));
      expect(defaultHeader2).toBeFalsy();
    });
  });
});

@Component({
  imports: [NzCalendarHeaderComponent],
  template: `
    <nz-calendar-header />
    <nz-calendar-header [(mode)]="mode" />
  `
})
class NzTestCalendarHeaderModeComponent {
  readonly mode = signal<'month' | 'year'>('month');
}

@Component({
  imports: [NzCalendarHeaderComponent],
  template: `
    <nz-calendar-header />
    <nz-calendar-header [fullscreen]="fullscreen()" />
  `
})
class NzTestCalendarHeaderFullscreenComponent {
  readonly fullscreen = signal(true);
}

@Component({
  imports: [NzCalendarHeaderComponent],
  template: `
    <nz-calendar-header />
    <nz-calendar-header [activeDate]="activeDate" />
  `
})
class NzTestCalendarHeaderActiveDateComponent {
  activeDate = new CandyDate(new Date(2001, 1, 3));
}

@Component({
  imports: [NzCalendarHeaderComponent],
  template: `
    <nz-calendar-header
      [nzCustomHeader]="customHeader()"
      (yearChange)="year.set($event)"
      (monthChange)="month.set($event)"
    />

    <ng-template #customHeaderElement>
      <p>custom header</p>
    </ng-template>
  `
})
class NzTestCalendarHeaderChangesComponent {
  @ViewChild('customHeaderElement', { static: true }) customHeaderElement!: TemplateRef<NzSafeAny>;

  readonly year = signal<number | null>(null);
  readonly month = signal<number | null>(null);
  readonly customHeader = signal<TemplateRef<void> | undefined>(undefined);
}
