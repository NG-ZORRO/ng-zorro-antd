/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { Platform } from '@angular/cdk/platform';
import { CdkVirtualScrollViewport, ScrollingModule } from '@angular/cdk/scrolling';
import { NgTemplateOutlet } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  ElementRef,
  EventEmitter,
  inject,
  Input,
  NgZone,
  OnChanges,
  Output,
  Renderer2,
  SimpleChanges,
  TemplateRef,
  TrackByFunction,
  ViewChild,
  ViewEncapsulation
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { EMPTY, merge, Subject } from 'rxjs';
import { delay, filter, startWith, switchMap } from 'rxjs/operators';

import { NzResizeObserver } from 'ng-zorro-antd/cdk/resize-observer';
import { NzResizeService } from 'ng-zorro-antd/core/services';
import { NzSafeAny } from 'ng-zorro-antd/core/types';
import { fromEventOutsideAngular } from 'ng-zorro-antd/core/util';

import { NzTableScrollbar, NzTableSummaryFixedType } from '../table.types';
import { NzTableContentComponent } from './table-content.component';
import { NzTbodyComponent } from './tbody.component';

@Component({
  selector: 'nz-table-inner-scroll',
  encapsulation: ViewEncapsulation.None,
  template: `
    @if (scrollY) {
      <div #tableHeaderElement [style]="headerStyleMap" class="ant-table-header nz-table-hide-scrollbar">
        <table
          nz-table-content
          tableLayout="fixed"
          [scrollX]="scrollX"
          [listOfColWidth]="listOfColWidth"
          [theadTemplate]="theadTemplate"
          [tfootTemplate]="tfootFixed === 'top' ? tfootTemplate : null"
        ></table>
      </div>
      @if (!virtualTemplate) {
        <div #tableBodyElement cdkScrollable class="ant-table-body" [style]="bodyStyleMap">
          <table
            nz-table-content
            tableLayout="fixed"
            [scrollX]="scrollX"
            [listOfColWidth]="listOfColWidth"
            [contentTemplate]="contentTemplate"
          ></table>
        </div>
      } @else {
        <cdk-virtual-scroll-viewport
          #tableBodyElement
          [itemSize]="virtualItemSize"
          [maxBufferPx]="virtualMaxBufferPx"
          [minBufferPx]="virtualMinBufferPx"
          [style.height]="data.length ? scrollY : noDataVirtualHeight"
        >
          <table nz-table-content tableLayout="fixed" [scrollX]="scrollX" [listOfColWidth]="listOfColWidth">
            <tbody>
              <ng-container *cdkVirtualFor="let item of data; let i = index; trackBy: virtualForTrackBy">
                <ng-template
                  [ngTemplateOutlet]="virtualTemplate"
                  [ngTemplateOutletContext]="{ $implicit: item, index: i }"
                />
              </ng-container>
            </tbody>
          </table>
        </cdk-virtual-scroll-viewport>
      }
      @if (tfootFixed === 'bottom') {
        <div #tableFootElement class="ant-table-summary" [style]="headerStyleMap">
          <table
            nz-table-content
            tableLayout="fixed"
            [scrollX]="scrollX"
            [listOfColWidth]="listOfColWidth"
            [tfootTemplate]="tfootTemplate"
          ></table>
        </div>
      }
    } @else {
      <div class="ant-table-content" #tableBodyElement [style]="bodyStyleMap">
        <table
          nz-table-content
          tableLayout="fixed"
          [scrollX]="scrollX"
          [listOfColWidth]="listOfColWidth"
          [theadTemplate]="theadTemplate"
          [contentTemplate]="contentTemplate"
          [tfootTemplate]="tfootTemplate"
        ></table>
      </div>
    }
  `,
  host: { class: 'ant-table-container' },
  imports: [NzTableContentComponent, ScrollingModule, NgTemplateOutlet, NzTbodyComponent]
})
export class NzTableInnerScrollComponent<T> implements OnChanges, AfterViewInit {
  private renderer = inject(Renderer2);
  private ngZone = inject(NgZone);
  private platform = inject(Platform);
  private resizeService = inject(NzResizeService);
  private nzResizeObserver = inject(NzResizeObserver);
  private cdr = inject(ChangeDetectorRef);
  private destroyRef = inject(DestroyRef);

  @Input() data: readonly T[] = [];
  @Input() scrollX: string | null = null;
  @Input() scrollY: string | null = null;
  @Input() contentTemplate: TemplateRef<NzSafeAny> | null = null;
  @Input() widthConfig: string[] = [];
  @Input() listOfColWidth: ReadonlyArray<string | null> = [];
  @Input() theadTemplate: TemplateRef<NzSafeAny> | null = null;
  @Input() tfootTemplate: TemplateRef<NzSafeAny> | null = null;
  @Input() tfootFixed: NzTableSummaryFixedType | null = null;
  @Input() virtualTemplate: TemplateRef<NzSafeAny> | null = null;
  @Input() virtualItemSize = 0;
  @Input() virtualMaxBufferPx = 200;
  @Input() virtualMinBufferPx = 100;
  @Input() tableMainElement?: HTMLDivElement;
  @Input() virtualForTrackBy: TrackByFunction<T> = index => index;
  @ViewChild('tableHeaderElement', { read: ElementRef }) tableHeaderElement!: ElementRef;
  @ViewChild('tableBodyElement', { read: ElementRef }) tableBodyElement!: ElementRef;
  @ViewChild('tableFootElement', { read: ElementRef }) tableFootElement?: ElementRef;
  @ViewChild(CdkVirtualScrollViewport, { read: CdkVirtualScrollViewport })
  cdkVirtualScrollViewport?: CdkVirtualScrollViewport;
  headerStyleMap = {};
  bodyStyleMap = {};
  @Input() verticalScrollBarWidth = 0;
  @Input() noDataVirtualHeight = '182px';
  @Input() scrollbar: NzTableScrollbar = 'always';
  /** Emits when the vertical scrollbar of the body appears / disappears (only when `scrollbar` is `'auto'`). */
  @Output() readonly verticalScrollbarChange = new EventEmitter<boolean>();
  hasVerticalScrollbar = false;
  private data$ = new Subject<void>();
  private scroll$ = new Subject<void>();

  private setScrollPositionClassName(clear: boolean = false): void {
    const { scrollWidth, scrollLeft, clientWidth } = this.tableBodyElement.nativeElement;
    const leftClassName = 'ant-table-ping-left';
    const rightClassName = 'ant-table-ping-right';
    if ((scrollWidth === clientWidth && scrollWidth !== 0) || clear) {
      this.renderer.removeClass(this.tableMainElement, leftClassName);
      this.renderer.removeClass(this.tableMainElement, rightClassName);
    } else if (scrollLeft === 0) {
      this.renderer.removeClass(this.tableMainElement, leftClassName);
      this.renderer.addClass(this.tableMainElement, rightClassName);
    } else if (scrollWidth - scrollLeft - clientWidth <= 1) {
      // scrollLeft can be fractional while scrollWidth and clientWidth are integers.
      this.renderer.removeClass(this.tableMainElement, rightClassName);
      this.renderer.addClass(this.tableMainElement, leftClassName);
    } else {
      this.renderer.addClass(this.tableMainElement, leftClassName);
      this.renderer.addClass(this.tableMainElement, rightClassName);
    }
  }

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.setScrollPositionClassName(true);
    });
  }

  /** `scrollbar: 'auto'` only applies to the regular body, the virtual scroll viewport always shows the scrollbar. */
  private get isAutoScrollbar(): boolean {
    return this.scrollbar === 'auto' && !this.virtualTemplate;
  }

  private updateStyleMap(): void {
    const showScrollbarGutter =
      !!this.scrollY && this.verticalScrollBarWidth !== 0 && (!this.isAutoScrollbar || this.hasVerticalScrollbar);
    this.headerStyleMap = {
      overflowX: 'hidden',
      overflowY: showScrollbarGutter ? 'scroll' : 'hidden'
    };
    this.bodyStyleMap = {
      overflowY: this.scrollY ? (this.isAutoScrollbar ? 'auto' : 'scroll') : 'hidden',
      overflowX: this.scrollX ? 'auto' : null,
      maxHeight: this.scrollY
    };
  }

  private checkVerticalScrollbar(): void {
    const body: HTMLElement | undefined = this.tableBodyElement?.nativeElement;
    const hasVerticalScrollbar = !!body && this.isAutoScrollbar && body.scrollHeight > body.clientHeight;
    if (hasVerticalScrollbar !== this.hasVerticalScrollbar) {
      this.ngZone.run(() => {
        this.hasVerticalScrollbar = hasVerticalScrollbar;
        this.updateStyleMap();
        this.verticalScrollbarChange.emit(hasVerticalScrollbar);
        this.cdr.markForCheck();
      });
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    const { scrollX, scrollY, data, verticalScrollBarWidth, scrollbar, virtualTemplate } = changes;
    if (scrollX || scrollY || verticalScrollBarWidth || scrollbar || virtualTemplate) {
      this.updateStyleMap();
      // Caretaker note: we have to emit the value outside the Angular zone, thus DOM timer (`delay(0)`) and `scroll`
      // event listener will be also added outside the Angular zone.
      this.ngZone.runOutsideAngular(() => this.scroll$.next());
    }
    if (data) {
      // See the comment above.
      this.ngZone.runOutsideAngular(() => this.data$.next());
    }
  }

  ngAfterViewInit(): void {
    if (this.platform.isBrowser) {
      const scrollEvent$ = this.scroll$.pipe(
        startWith(null),
        delay(0),
        switchMap(() =>
          fromEventOutsideAngular<MouseEvent>(this.tableBodyElement.nativeElement, 'scroll').pipe(startWith(true))
        )
      );
      const resize$ = this.resizeService.connect();
      merge(scrollEvent$, resize$, this.data$, this.scroll$)
        .pipe(startWith(true), delay(0), takeUntilDestroyed(this.destroyRef))
        .subscribe(() => this.setScrollPositionClassName());
      scrollEvent$
        .pipe(
          filter(() => !!this.scrollY),
          takeUntilDestroyed(this.destroyRef)
        )
        .subscribe(() => {
          this.tableHeaderElement.nativeElement.scrollLeft = this.tableBodyElement.nativeElement.scrollLeft;
          if (this.tableFootElement) {
            this.tableFootElement.nativeElement.scrollLeft = this.tableBodyElement.nativeElement.scrollLeft;
          }
        });
      // `scrollbar: 'auto'`: track whether the body really overflows, i.e. whether its vertical scrollbar is visible.
      // The body size and its content size are observed, so it reacts to data, expand rows, filters, resize, etc.
      this.scroll$
        .pipe(
          startWith(null),
          delay(0),
          switchMap(() => {
            const body: HTMLElement | undefined = this.tableBodyElement?.nativeElement;
            if (!this.isAutoScrollbar || !this.scrollY || !body) {
              return merge([null]);
            }
            const content = body.querySelector('table');
            return merge(
              this.nzResizeObserver.observe(body),
              content ? this.nzResizeObserver.observe(content) : EMPTY,
              this.data$.pipe(delay(0))
            );
          }),
          takeUntilDestroyed(this.destroyRef)
        )
        .subscribe(() => this.checkVerticalScrollbar());
    }
  }
}
