/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  TemplateRef,
  ViewEncapsulation,
  booleanAttribute,
  inject
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';

import { NzStringTemplateOutletDirective } from 'ng-zorro-antd/core/outlet';
import { CandyDate, NzDateAdapter } from 'ng-zorro-antd/core/time';
import { NzI18nPipe } from 'ng-zorro-antd/i18n';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { NzSelectModule, NzSelectSizeType } from 'ng-zorro-antd/select';

@Component({
  selector: 'nz-calendar-header',
  exportAs: 'nzCalendarHeader',
  imports: [FormsModule, NzI18nPipe, NzSelectModule, NzRadioModule, NzStringTemplateOutletDirective],
  encapsulation: ViewEncapsulation.None,
  template: `
    @if (nzCustomHeader) {
      <ng-container *nzStringTemplateOutlet="nzCustomHeader">{{ nzCustomHeader }}</ng-container>
    } @else {
      <div class="ant-picker-calendar-header">
        <nz-select
          class="ant-picker-calendar-year-select"
          [nzSize]="size"
          [nzDropdownMatchSelectWidth]="false"
          [ngModel]="activeYear"
          [ngModelOptions]="{ standalone: true }"
          (ngModelChange)="updateYear($event)"
        >
          @for (year of years; track year.value) {
            <nz-option [nzLabel]="year.label" [nzValue]="year.value" />
          }
        </nz-select>

        @if (mode === 'month') {
          <nz-select
            class="ant-picker-calendar-month-select"
            [nzSize]="size"
            [nzDropdownMatchSelectWidth]="false"
            [ngModel]="activeMonth"
            [ngModelOptions]="{ standalone: true }"
            (ngModelChange)="monthChange.emit($event)"
          >
            @for (month of months; track month.value) {
              <nz-option [nzLabel]="month.label" [nzValue]="month.value" />
            }
          </nz-select>
        }

        <nz-radio-group
          class="ant-picker-calendar-mode-switch"
          [(ngModel)]="mode"
          [ngModelOptions]="{ standalone: true }"
          (ngModelChange)="modeChange.emit($event)"
          [nzSize]="size"
        >
          <label nz-radio-button nzValue="month">{{ 'Calendar.lang.month' | nzI18n }}</label>
          <label nz-radio-button nzValue="year">{{ 'Calendar.lang.year' | nzI18n }}</label>
        </nz-radio-group>
      </div>
    }
  `,
  host: {
    class: 'ant-fullcalendar-header',
    '[style.display]': `'block'`
  }
})
export class NzCalendarHeaderComponent implements OnInit, OnChanges {
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly dateAdapter = inject(NzDateAdapter);

  @Input() mode: 'month' | 'year' = 'month';
  @Input({ transform: booleanAttribute }) fullscreen: boolean = true;
  @Input() activeDate = new CandyDate();
  @Input() nzCustomHeader?: string | TemplateRef<void>;

  @Output() readonly modeChange = new EventEmitter<'month' | 'year'>();
  @Output() readonly yearChange = new EventEmitter<number>();
  @Output() readonly monthChange = new EventEmitter<number>();

  yearOffset: number = 10;
  yearTotal: number = 20;
  years: Array<{ label: string; value: number }> = [];
  months: Array<{ label: string; value: number }> = [];

  get activeYear(): number {
    return this.activeDate.getYear();
  }

  get activeMonth(): number {
    return this.activeDate.getMonth();
  }

  get size(): NzSelectSizeType {
    return this.fullscreen ? 'default' : 'small';
  }

  constructor() {
    this.dateAdapter.localeChanges.pipe(takeUntilDestroyed()).subscribe(() => {
      this.setUpYears();
      this.setUpMonths();
      this.cdr.markForCheck();
    });
  }

  ngOnInit(): void {
    this.setUpYears();
    this.setUpMonths();
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { activeDate } = changes;
    if (activeDate) {
      if (activeDate.previousValue?.getYear() !== activeDate.currentValue?.getYear()) {
        this.setUpYears();
      }
    }
  }

  updateYear(year: number): void {
    this.yearChange.emit(year);
    this.setUpYears(year);
  }

  private setUpYears(year?: number): void {
    const start = (year || this.activeYear) - this.yearOffset;
    const end = start + this.yearTotal;

    this.years = [];
    for (let i = start; i < end; i++) {
      this.years.push({ label: `${i}`, value: i });
    }
  }

  private setUpMonths(): void {
    this.months = [];

    for (let i = 0; i < 12; i++) {
      const dateInMonth = this.activeDate.setMonth(i);
      const monthText = this.dateAdapter.format(dateInMonth.nativeDate, 'MMM');
      this.months.push({ label: monthText, value: i });
    }
  }
}
