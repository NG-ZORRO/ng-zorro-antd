/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { Directionality } from '@angular/cdk/bidi';
import { CdkVirtualScrollViewport } from '@angular/cdk/scrolling';
import { NgTemplateOutlet } from '@angular/common';
import {
  afterNextRender,
  AfterViewInit,
  booleanAttribute,
  ChangeDetectorRef,
  Component,
  computed,
  ContentChild,
  DestroyRef,
  ElementRef,
  EventEmitter,
  inject,
  Injector,
  Input,
  OnChanges,
  OnInit,
  Output,
  signal,
  SimpleChanges,
  TemplateRef,
  TrackByFunction,
  ViewChild,
  ViewEncapsulation
} from '@angular/core';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { BehaviorSubject, combineLatest } from 'rxjs';
import { filter, map } from 'rxjs/operators';

import { NzResizeObserver } from 'ng-zorro-antd/cdk/resize-observer';
import { NzConfigKey, onConfigChangeEventForComponent, WithConfig } from 'ng-zorro-antd/core/config';
import { NzSafeAny } from 'ng-zorro-antd/core/types';
import { measureScrollbar } from 'ng-zorro-antd/core/util';
import { NzPaginationModule, PaginationItemRenderContext } from 'ng-zorro-antd/pagination';
import { NzSpinComponent } from 'ng-zorro-antd/spin';

import { NzTableDataService } from '../table-data.service';
import { NzTableStyleService } from '../table-style.service';
import {
  NzCustomColumn,
  NzTableLayout,
  NzTablePaginationPosition,
  NzTablePaginationType,
  NzTableQueryParams,
  NzTableScrollbar,
  NzTableSize,
  NzTableSummaryFixedType
} from '../table.types';
import { NzTableInnerDefaultComponent } from './table-inner-default.component';
import { NzTableInnerScrollComponent } from './table-inner-scroll.component';
import { NzTableVirtualScrollDirective } from './table-virtual-scroll.directive';
import { NzTableTitleFooterComponent } from './title-footer.component';

const NZ_CONFIG_MODULE_NAME: NzConfigKey = 'table';

@Component({
  selector: 'nz-table',
  exportAs: 'nzTable',
  providers: [NzTableStyleService, NzTableDataService],
  encapsulation: ViewEncapsulation.None,
  template: `
    <nz-spin [nzDelay]="nzLoadingDelay" [nzSpinning]="nzLoading" [nzIndicator]="nzLoadingIndicator">
      @if (nzPaginationPosition === 'both' || nzPaginationPosition === 'top') {
        <ng-template [ngTemplateOutlet]="paginationTemplate" />
      }
      <div
        #tableMainElement
        class="ant-table"
        [class.ant-table-rtl]="dir() === 'rtl'"
        [class.ant-table-fixed-header]="nzData.length && scrollY"
        [class.ant-table-fixed-column]="scrollX"
        [class.ant-table-has-fix-left]="hasFixLeft"
        [class.ant-table-has-fix-right]="hasFixRight"
        [class.ant-table-bordered]="nzBordered"
        [class.nz-table-out-bordered]="nzOuterBordered && !nzBordered"
        [class.ant-table-middle]="nzSize === 'middle'"
        [class.ant-table-small]="nzSize === 'small'"
      >
        @if (nzTitle) {
          <nz-table-title-footer [title]="nzTitle" />
        }
        @if (scrollY || scrollX) {
          <nz-table-inner-scroll
            [data]="data"
            [scrollX]="scrollX"
            [scrollY]="scrollY"
            [contentTemplate]="contentTemplate"
            [listOfColWidth]="listOfAutoColWidth"
            [theadTemplate]="theadTemplate"
            [tfootTemplate]="tfootTemplate"
            [tfootFixed]="tfootFixed"
            [verticalScrollBarWidth]="verticalScrollBarWidth"
            [scrollbar]="nzScrollbar"
            (verticalScrollbarChange)="onVerticalScrollbarChange($event)"
            [virtualTemplate]="nzVirtualScrollDirective ? nzVirtualScrollDirective.templateRef : null"
            [virtualItemSize]="nzVirtualItemSize"
            [virtualMaxBufferPx]="nzVirtualMaxBufferPx"
            [virtualMinBufferPx]="nzVirtualMinBufferPx"
            [tableMainElement]="tableMainElement"
            [virtualForTrackBy]="nzVirtualForTrackBy"
            [noDataVirtualHeight]="noDataVirtualHeight"
          />
        } @else {
          <nz-table-inner-default
            [tableLayout]="nzTableLayout"
            [listOfColWidth]="listOfManualColWidth"
            [theadTemplate]="theadTemplate"
            [contentTemplate]="contentTemplate"
            [tfootTemplate]="tfootTemplate"
          />
        }
        @if (nzFooter) {
          <nz-table-title-footer [footer]="nzFooter" />
        }
      </div>
      @if (nzPaginationPosition === 'both' || nzPaginationPosition === 'bottom') {
        <ng-template [ngTemplateOutlet]="paginationTemplate" />
      }
    </nz-spin>
    <ng-template #paginationTemplate>
      @if (nzShowPagination && data.length) {
        <nz-pagination
          [hidden]="!showPagination"
          class="ant-table-pagination ant-table-pagination-right"
          [nzShowSizeChanger]="nzShowSizeChanger"
          [nzPageSizeOptions]="nzPageSizeOptions"
          [nzItemRender]="nzItemRender!"
          [nzShowQuickJumper]="nzShowQuickJumper"
          [nzHideOnSinglePage]="nzHideOnSinglePage"
          [nzShowTotal]="nzShowTotal"
          [nzSize]="nzPaginationType === 'small' ? 'small' : nzSize === 'default' ? 'default' : 'small'"
          [nzPageSize]="nzPageSize"
          [nzTotal]="nzTotal"
          [nzSimple]="nzSimple"
          [nzPageIndex]="nzPageIndex"
          (nzPageSizeChange)="onPageSizeChange($event)"
          (nzPageIndexChange)="onPageIndexChange($event)"
        />
      }
    </ng-template>
    <ng-template #contentTemplate>
      <ng-content />
    </ng-template>
  `,
  host: {
    class: 'ant-table-wrapper',
    '[class.ant-table-wrapper-rtl]': 'dir() === "rtl"',
    '[class.ant-table-custom-column]': `nzCustomColumn.length`
  },
  imports: [
    NzSpinComponent,
    NgTemplateOutlet,
    NzTableTitleFooterComponent,
    NzTableInnerScrollComponent,
    NzTableInnerDefaultComponent,
    NzPaginationModule
  ]
})
export class NzTableComponent<T> implements OnInit, OnChanges, AfterViewInit {
  readonly _nzModuleName: NzConfigKey = NZ_CONFIG_MODULE_NAME;

  private elementRef = inject(ElementRef);
  private nzResizeObserver = inject(NzResizeObserver);
  private cdr = inject(ChangeDetectorRef);
  private injector = inject(Injector);
  private nzTableStyleService = inject(NzTableStyleService);
  private nzTableDataService = inject(NzTableDataService<T>);
  protected readonly dir = inject(Directionality).valueSignal;
  private destroyRef = inject(DestroyRef);

  @Input() nzTableLayout: NzTableLayout = 'auto';
  @Input() nzShowTotal: TemplateRef<{ $implicit: number; range: [number, number] }> | null = null;
  @Input() nzItemRender: TemplateRef<PaginationItemRenderContext> | null = null;
  @Input() nzTitle: string | TemplateRef<NzSafeAny> | null = null;
  @Input() nzFooter: string | TemplateRef<NzSafeAny> | null = null;
  @Input() nzNoResult: string | TemplateRef<NzSafeAny> | undefined = undefined;
  @Input() nzPageSizeOptions = [10, 20, 30, 40, 50];
  @Input() nzVirtualItemSize = 0;
  @Input() nzVirtualMaxBufferPx = 200;
  @Input() nzVirtualMinBufferPx = 100;
  @Input() nzVirtualForTrackBy: TrackByFunction<T> = index => index;
  @Input() nzLoadingDelay = 0;
  @Input() nzPageIndex = 1;
  @Input() nzPageSize = 10;
  @Input() nzTotal = 0;
  @Input() nzWidthConfig: ReadonlyArray<string | null> = [];
  @Input() nzData: readonly T[] = [];
  @Input() nzCustomColumn: NzCustomColumn[] = [];

  @Input() nzPaginationPosition: NzTablePaginationPosition = 'bottom';
  @Input() nzScroll: { x?: string | null; y?: string | null } = { x: null, y: null };
  @Input() noDataVirtualHeight = '182px';
  @Input() nzPaginationType: NzTablePaginationType = 'default';
  @Input({ transform: booleanAttribute }) nzFrontPagination = true;
  @Input({ transform: booleanAttribute }) nzTemplateMode = false;
  @Input({ transform: booleanAttribute }) nzShowPagination = true;
  @Input({ transform: booleanAttribute }) nzLoading = false;
  @Input({ transform: booleanAttribute }) nzOuterBordered = false;
  @Input() @WithConfig() nzLoadingIndicator: TemplateRef<NzSafeAny> | null = null;
  @Input({ transform: booleanAttribute }) @WithConfig() nzBordered: boolean = false;
  @Input() @WithConfig() nzSize: NzTableSize = 'default';
  @Input({ transform: booleanAttribute }) @WithConfig() nzShowSizeChanger: boolean = false;
  @Input({ transform: booleanAttribute }) @WithConfig() nzHideOnSinglePage: boolean = false;
  @Input({ transform: booleanAttribute }) @WithConfig() nzShowQuickJumper: boolean = false;
  @Input({ transform: booleanAttribute }) @WithConfig() nzSimple: boolean = false;
  /**
   * Vertical scrollbar behaviour when `nzScroll.y` is set.
   * `'auto'` renders the scrollbar (and the header gutter) only when the body content overflows.
   */
  @Input() @WithConfig() nzScrollbar: NzTableScrollbar = 'always';
  @Output() readonly nzPageSizeChange = new EventEmitter<number>();
  @Output() readonly nzPageIndexChange = new EventEmitter<number>();
  @Output() readonly nzQueryParams = new EventEmitter<NzTableQueryParams>();
  @Output() readonly nzCurrentPageDataChange = new EventEmitter<readonly T[]>();
  @Output() readonly nzCustomColumnChange = new EventEmitter<readonly NzCustomColumn[]>();

  /** public data for ngFor tr */
  public data: readonly T[] = [];
  public cdkVirtualScrollViewport?: CdkVirtualScrollViewport;
  theadTemplate: TemplateRef<NzSafeAny> | null = null;
  tfootTemplate: TemplateRef<NzSafeAny> | null = null;
  tfootFixed: NzTableSummaryFixedType | null = null;
  listOfAutoColWidth: ReadonlyArray<string | null> = [];
  listOfManualColWidth: ReadonlyArray<string | null> = [];
  hasFixLeft = false;
  hasFixRight = false;
  showPagination = true;
  private templateMode$ = new BehaviorSubject<boolean>(false);
  private hasMeasuredScrollBar = false;
  private readonly scrollYSignal = signal<string | null>(null);
  private readonly verticalScrollBarWidthSignal = signal(0);
  private readonly effectiveVerticalScrollBarWidth$ = toObservable(
    computed(() => (this.scrollYSignal() ? this.verticalScrollBarWidthSignal() : 0))
  );
  /** The effective `nzScrollbar`, from the input or the global config. */
  private readonly scrollbarMode = signal<NzTableScrollbar>('always');
  /** Whether the scrollable body currently shows a vertical scrollbar (only tracked when `nzScrollbar` is `'auto'`). */
  private readonly hasVerticalScrollbar = signal(false);
  private readonly isScrollbarHidden$ = toObservable(
    computed(() => this.scrollbarMode() === 'auto' && !this.hasVerticalScrollbar())
  );
  @ContentChild(NzTableVirtualScrollDirective, { static: false })
  nzVirtualScrollDirective!: NzTableVirtualScrollDirective<T>;
  @ViewChild(NzTableInnerScrollComponent) nzTableInnerScrollComponent!: NzTableInnerScrollComponent<T>;

  scrollX: string | null = null;
  get scrollY(): string | null {
    return this.scrollYSignal();
  }
  set scrollY(value: string | null) {
    this.scrollYSignal.set(value);
  }

  get verticalScrollBarWidth(): number {
    return this.verticalScrollBarWidthSignal();
  }
  set verticalScrollBarWidth(value: number) {
    this.verticalScrollBarWidthSignal.set(value);
  }
  onPageSizeChange(size: number): void {
    this.nzTableDataService.updatePageSize(size);
  }

  onPageIndexChange(index: number): void {
    this.nzTableDataService.updatePageIndex(index);
  }

  constructor() {
    this.scrollbarMode.set(this.nzScrollbar);
    onConfigChangeEventForComponent(NZ_CONFIG_MODULE_NAME, () => {
      this.cdr.markForCheck();
      this.refreshScrollbarMode();
    });
  }

  ngOnInit(): void {
    const { pageIndexDistinct$, pageSizeDistinct$, listOfCurrentPageData$, total$, queryParams$, listOfCustomColumn$ } =
      this.nzTableDataService;
    const { theadTemplate$, tfootTemplate$, tfootFixed$, hasFixLeft$, hasFixRight$ } = this.nzTableStyleService;

    queryParams$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(this.nzQueryParams);
    pageIndexDistinct$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(pageIndex => {
      if (pageIndex !== this.nzPageIndex) {
        this.nzPageIndex = pageIndex;
        this.nzPageIndexChange.next(pageIndex);
      }
    });
    pageSizeDistinct$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(pageSize => {
      if (pageSize !== this.nzPageSize) {
        this.nzPageSize = pageSize;
        this.nzPageSizeChange.next(pageSize);
      }
    });
    total$
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        filter(total => this.nzFrontPagination && total !== this.nzTotal)
      )
      .subscribe(total => {
        this.nzTotal = total;
        this.cdr.markForCheck();
      });
    listOfCurrentPageData$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(data => {
      this.data = data;
      this.nzCurrentPageDataChange.next(data);
      this.cdr.markForCheck();
    });

    listOfCustomColumn$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(data => {
      this.nzCustomColumn = data;
      this.nzCustomColumnChange.next(data);
      this.cdr.markForCheck();
    });

    theadTemplate$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(theadTemplate => {
      this.theadTemplate = theadTemplate;
      this.cdr.markForCheck();
    });

    combineLatest([tfootTemplate$, tfootFixed$])
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(([tfootTemplate, tfootFixed]) => {
        this.tfootTemplate = tfootTemplate;
        this.tfootFixed = tfootFixed;
        this.cdr.markForCheck();
      });

    hasFixLeft$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(hasFixLeft => {
      this.hasFixLeft = hasFixLeft;
      this.cdr.markForCheck();
    });

    hasFixRight$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(hasFixRight => {
      this.hasFixRight = hasFixRight;
      this.cdr.markForCheck();
    });

    combineLatest([total$, this.templateMode$])
      .pipe(
        map(([total, templateMode]) => total === 0 && !templateMode),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(empty => {
        this.nzTableStyleService.setShowEmpty(empty);
      });

    this.nzTableStyleService.listOfListOfThWidthPx$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(listOfWidth => {
      this.listOfAutoColWidth = listOfWidth;
      this.cdr.markForCheck();
    });
    this.nzTableStyleService.manualWidthConfigPx$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(listOfWidth => {
      this.listOfManualColWidth = listOfWidth;
      this.cdr.markForCheck();
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    const {
      nzScroll,
      nzPageIndex,
      nzPageSize,
      nzFrontPagination,
      nzData,
      nzCustomColumn,
      nzWidthConfig,
      nzNoResult,
      nzTemplateMode,
      nzScrollbar
    } = changes;
    if (nzPageIndex) {
      this.nzTableDataService.updatePageIndex(this.nzPageIndex);
    }
    if (nzPageSize) {
      this.nzTableDataService.updatePageSize(this.nzPageSize);
    }
    if (nzData) {
      this.nzData = this.nzData || [];
      this.nzTableDataService.updateListOfData(this.nzData);
    }
    if (nzCustomColumn) {
      this.nzCustomColumn = this.nzCustomColumn || [];
      this.nzTableDataService.updateListOfCustomColumn(this.nzCustomColumn);
    }
    if (nzFrontPagination) {
      this.nzTableDataService.updateFrontPagination(this.nzFrontPagination);
    }
    if (nzScroll) {
      this.setScrollOnChanges();
    }
    if (nzScrollbar) {
      this.refreshScrollbarMode();
    }
    if (nzWidthConfig) {
      this.nzTableStyleService.setTableWidthConfig(this.nzWidthConfig);
    }
    if (nzTemplateMode) {
      this.templateMode$.next(this.nzTemplateMode);
    }
    if (nzNoResult) {
      this.nzTableStyleService.setNoResult(this.nzNoResult);
    }

    this.updateShowPagination();
  }

  ngAfterViewInit(): void {
    combineLatest([
      // Use contentRect rather than getBoundingClientRect so ancestor CSS transforms
      // (e.g. a modal's open animation) do not skew the measured host width.
      this.nzResizeObserver.observe(this.elementRef).pipe(map(([entry]) => entry.contentRect.width)),
      this.effectiveVerticalScrollBarWidth$,
      this.isScrollbarHidden$
    ])
      .pipe(
        map(([width, scrollBarWidth, hidden]) =>
          // virtual scroll ignores `nzScrollbar`: its viewport always shows the scrollbar
          Math.floor(width - (hidden && !this.nzVirtualScrollDirective ? 0 : scrollBarWidth))
        ),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(this.nzTableStyleService.hostWidth$);
    if (this.nzTableInnerScrollComponent?.cdkVirtualScrollViewport) {
      this.cdkVirtualScrollViewport = this.nzTableInnerScrollComponent.cdkVirtualScrollViewport;
    }
  }

  onVerticalScrollbarChange(hasVerticalScrollbar: boolean): void {
    this.hasVerticalScrollbar.set(hasVerticalScrollbar);
    // The auto measured column widths were computed for the previous body width (with / without scrollbar)
    this.nzTableStyleService.invalidateColWidth();
  }

  private refreshScrollbarMode(): void {
    if (this.nzScrollbar === this.scrollbarMode()) {
      return;
    }
    this.scrollbarMode.set(this.nzScrollbar);
    // The gutter may change without the inner scroll component reporting a scrollbar state change.
    this.nzTableStyleService.invalidateColWidth();
  }

  private setScrollOnChanges(): void {
    this.scrollX = (this.nzScroll && this.nzScroll.x) || null;
    this.scrollY = (this.nzScroll && this.nzScroll.y) || null;
    if (!this.scrollY) {
      // the inner scroll component (and its scrollbar state) is destroyed or no longer scrolls vertically
      this.hasVerticalScrollbar.set(false);
    }
    this.nzTableStyleService.setScroll(this.scrollX, this.scrollY);
    this.measureVerticalScrollBar();
  }

  private measureVerticalScrollBar(): void {
    if (this.hasMeasuredScrollBar || !this.scrollY) {
      return;
    }
    this.hasMeasuredScrollBar = true;
    // Measure after the initial render pass so reading layout properties does not
    // force a synchronous style flush before sibling host bindings are applied.
    afterNextRender(
      () => {
        this.verticalScrollBarWidthSignal.set(measureScrollbar('vertical'));
      },
      { injector: this.injector }
    );
  }

  private updateShowPagination(): void {
    this.showPagination =
      (this.nzHideOnSinglePage && this.nzData.length > this.nzPageSize) ||
      (this.nzData.length > 0 && !this.nzHideOnSinglePage) ||
      (!this.nzFrontPagination && this.nzTotal > this.nzPageSize);
  }
}
