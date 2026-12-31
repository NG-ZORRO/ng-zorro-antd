/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import {
  ChangeDetectionStrategy,
  Component,
  DebugElement,
  OnInit,
  signal,
  ViewChild,
  ViewEncapsulation
} from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { asyncScheduler, Observable, Subject, take } from 'rxjs';

import { vi } from 'vitest';

import { NzResizeObserver } from 'ng-zorro-antd/cdk/resize-observer';
import { NzConfigService } from 'ng-zorro-antd/core/config';
import { sleep, testDirectionality, updateNonSignalsInput } from 'ng-zorro-antd/core/testing';
import { measureScrollbar } from 'ng-zorro-antd/core/util';
import { NzI18nService } from 'ng-zorro-antd/i18n';
import en_US from 'ng-zorro-antd/i18n/languages/en_US';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { provideNzIconsTesting } from 'ng-zorro-antd/icon/testing';
import { NzInputModule } from 'ng-zorro-antd/input';
import {
  NzTableComponent,
  NzTableDataService,
  NzTableFilterList,
  NzTableInnerScrollComponent,
  NzTableModule,
  NzTableQueryParams,
  NzTableScrollbar,
  NzTableSize,
  NzTableStyleService
} from 'ng-zorro-antd/table';

describe('nz-table', () => {
  describe('scrollbar measurement', () => {
    beforeEach(() => {
      TestBed.configureTestingModule({
        providers: [provideNzIconsTesting()]
      });
    });

    it('should not trigger initial CSS transitions on sibling nz-input-wrapper', () => {
      const fixture = TestBed.createComponent(NzTestTableWithInputWrapperComponent);
      fixture.detectChanges();

      const wrapper: HTMLElement = fixture.nativeElement.querySelector('nz-input-wrapper');
      expect(wrapper.classList).toContain('ant-input-affix-wrapper');
      expect(wrapper.getAnimations()).toHaveLength(0);
      expect(getComputedStyle(wrapper).paddingLeft).toBe('11px');
    });

    it('should not trigger initial CSS transitions on sibling nz-input-wrapper when scrollY is enabled', () => {
      const fixture = TestBed.createComponent(NzTestTableWithInputWrapperComponent);
      fixture.componentInstance.scroll.set({ y: '240px' });
      fixture.detectChanges();

      const wrapper: HTMLElement = fixture.nativeElement.querySelector('nz-input-wrapper');
      expect(wrapper.classList).toContain('ant-input-affix-wrapper');
      expect(wrapper.getAnimations()).toHaveLength(0);
      expect(getComputedStyle(wrapper).paddingLeft).toBe('11px');
    });

    it('should update header overflowY when verticalScrollBarWidth changes', () => {
      const fixture = TestBed.createComponent(NzTestTableInnerScrollBarWidthComponent);
      fixture.detectChanges();

      const header: HTMLElement = fixture.nativeElement.querySelector('.ant-table-header');
      expect(header.style.overflowY).toBe('hidden');

      fixture.componentInstance.verticalScrollBarWidth.set(15);
      fixture.detectChanges();
      expect(header.style.overflowY).toBe('scroll');
    });

    it('should measure hostWidth from contentRect rather than getBoundingClientRect', () => {
      const resizeEntries$ = new Subject<ResizeObserverEntry[]>();
      TestBed.configureTestingModule({
        providers: [{ provide: NzResizeObserver, useValue: { observe: () => resizeEntries$ } }]
      });

      const fixture = TestBed.createComponent(NzTestTableEmptyScrollComponent);
      fixture.detectChanges();

      const tableEl: HTMLElement = fixture.nativeElement.querySelector('nz-table');
      vi.spyOn(tableEl, 'getBoundingClientRect').mockReturnValue({ width: 130 } as DOMRect);

      resizeEntries$.next([
        { target: tableEl, contentRect: { width: 652 } as DOMRectReadOnly } as unknown as ResizeObserverEntry
      ]);
      fixture.detectChanges();

      const expandedRowFixed: HTMLElement = fixture.nativeElement.querySelector('.ant-table-expanded-row-fixed');
      expect(expandedRowFixed.style.width).toBe('652px');
    });
  });
  describe('basic nz-table', () => {
    let fixture: ComponentFixture<NzTestTableBasicComponent>;
    let testComponent: NzTestTableBasicComponent;
    let table: DebugElement;

    beforeEach(() => {
      fixture = TestBed.createComponent(NzTestTableBasicComponent);
      fixture.detectChanges();
      testComponent = fixture.debugElement.componentInstance;
      table = fixture.debugElement.query(By.directive(NzTableComponent));
    });

    it('should className correct', () => {
      fixture.detectChanges();
      expect(table.nativeElement.classList).toContain('ant-table-wrapper');
    });

    it('should pageIndex set work', () => {
      fixture.detectChanges();
      expect(testComponent.pageIndex()).toBe(1);
      expect(testComponent.pageIndexChange).toHaveBeenCalledTimes(0);
      expect(table.nativeElement.querySelector('.ant-pagination-item-active').innerText).toBe('1');
      testComponent.pageIndex.set(2);
      fixture.detectChanges();
      expect(testComponent.pageIndexChange).toHaveBeenCalledTimes(0);
      expect(table.nativeElement.querySelector('.ant-pagination-item-active').innerText).toBe('2');
    });

    it('should pageIndex click work', () => {
      fixture.detectChanges();
      expect(testComponent.pageIndex()).toBe(1);
      expect(testComponent.pageIndexChange).toHaveBeenCalledTimes(0);
      table.nativeElement.querySelectorAll('.ant-pagination-item')[1].click();
      fixture.detectChanges();
      expect(testComponent.pageIndex()).toBe(2);
      expect(testComponent.pageIndexChange).toHaveBeenCalledTimes(1);
      expect(table.nativeElement.querySelector('.ant-pagination-item-active').innerText).toBe('2');
    });

    it('should pageSize change work', () => {
      fixture.detectChanges();
      expect(testComponent.pageSize()).toBe(10);
      expect(testComponent.pageSizeChange).toHaveBeenCalledTimes(0);
      expect(testComponent.pageIndexChange).toHaveBeenCalledTimes(0);
      expect(table.nativeElement.querySelectorAll('.ant-pagination-item').length).toBe(2);
      testComponent.pageSize.set(20);
      fixture.detectChanges();
      expect(table.nativeElement.querySelectorAll('.ant-pagination-item').length).toBe(1);
      expect(testComponent.pageIndexChange).toHaveBeenCalledTimes(0);
      expect(testComponent.pageIndexChange).toHaveBeenCalledTimes(0);
    });

    it('should not crash when pageSize is zero', () => {
      testComponent.pageSize.set(0);
      fixture.detectChanges();
      expect(table.nativeElement.querySelectorAll('.ant-table-tbody tr').length).toBe(20);
      expect(table.nativeElement.querySelectorAll('.ant-pagination-item').length).toBe(1);
    });

    it('should pageSize change check pageIndex bounding', async () => {
      fixture.detectChanges();
      expect(testComponent.pageSize()).toBe(10);
      expect(testComponent.pageIndex()).toBe(1);
      expect(testComponent.pageSizeChange).toHaveBeenCalledTimes(0);
      expect(testComponent.pageIndexChange).toHaveBeenCalledTimes(0);
      testComponent.pageIndex.set(2);
      fixture.detectChanges();
      expect(testComponent.pageSizeChange).toHaveBeenCalledTimes(0);
      expect(testComponent.pageIndexChange).toHaveBeenCalledTimes(0);

      testComponent.pageSize.set(5);
      fixture.detectChanges();
      await updateNonSignalsInput(fixture);
      fixture.detectChanges();
      expect(testComponent.pageIndex()).toBe(2);
      expect(testComponent.pageSizeChange).toHaveBeenCalledTimes(0);
      expect(testComponent.pageIndexChange).toHaveBeenCalledTimes(0);

      testComponent.nzTableComponent.onPageIndexChange(1);
      fixture.detectChanges();
      await updateNonSignalsInput(fixture);
      fixture.detectChanges();
      expect(testComponent.pageIndex()).toBe(1);
      expect(testComponent.pageSizeChange).toHaveBeenCalledTimes(0);
      expect(testComponent.pageIndexChange).toHaveBeenCalledTimes(1);
      fixture.destroy();
    });

    it('should nzData change check pageIndex bounding', async () => {
      fixture.detectChanges();
      expect(testComponent.pageSize()).toBe(10);
      expect(testComponent.pageIndex()).toBe(1);
      expect(testComponent.pageSizeChange).toHaveBeenCalledTimes(0);
      expect(testComponent.pageIndexChange).toHaveBeenCalledTimes(0);
      testComponent.pageIndex.set(2);
      fixture.detectChanges();
      expect(testComponent.pageSizeChange).toHaveBeenCalledTimes(0);
      expect(testComponent.pageIndexChange).toHaveBeenCalledTimes(0);
      testComponent.dataSet.set([...testComponent.dataSet(), ...testComponent.dataSet()]);
      fixture.detectChanges();
      await updateNonSignalsInput(fixture);
      fixture.detectChanges();
      expect(testComponent.pageIndex()).toBe(2);
      expect(testComponent.pageSizeChange).toHaveBeenCalledTimes(0);
      expect(testComponent.pageIndexChange).toHaveBeenCalledTimes(0);
      testComponent.dataSet.set(testComponent.dataSet().slice(0, 10));
      fixture.detectChanges();
      await updateNonSignalsInput(fixture);
      fixture.detectChanges();
      expect(testComponent.pageIndex()).toBe(1);
      expect(testComponent.pageSizeChange).toHaveBeenCalledTimes(0);
      expect(testComponent.pageIndexChange).toHaveBeenCalledTimes(1);
      fixture.destroy();
    });

    it('should pagination simple work', () => {
      fixture.detectChanges();
      expect(table.nativeElement.querySelector('.ant-pagination-simple')).toBeNull();
      testComponent.simple.set(true);
      fixture.detectChanges();
      expect(table.nativeElement.querySelector('.ant-pagination-simple')).toBeDefined();
    });

    it('should pagination work', () => {
      fixture.detectChanges();
      expect(table.nativeElement.querySelector('.ant-pagination')).toBeDefined();
      expect(table.nativeElement.querySelectorAll('.ant-table-tbody tr').length).toBe(10);
      testComponent.pagination.set(false);
      testComponent.front.set(false);
      fixture.detectChanges();
      expect(table.nativeElement.querySelector('.ant-pagination')).toBeNull();
      expect(table.nativeElement.querySelectorAll('.ant-table-tbody tr').length).toBe(20);
    });

    it('should bordered work', () => {
      fixture.detectChanges();
      expect(table.nativeElement.querySelector('.ant-table').classList).not.toContain('ant-table-bordered');
      testComponent.bordered.set(true);
      fixture.detectChanges();
      expect(table.nativeElement.querySelector('.ant-table').classList).toContain('ant-table-bordered');
    });

    it('should size work', () => {
      fixture.detectChanges();
      expect(testComponent.size()).toBe('small');
      expect(table.nativeElement.querySelector('.ant-table').classList).toContain('ant-table-small');
      testComponent.size.set('middle');
      fixture.detectChanges();
      expect(table.nativeElement.querySelector('.ant-table').classList).toContain('ant-table-middle');
      testComponent.size.set('default');
      fixture.detectChanges();
      expect(table.nativeElement.querySelector('.ant-table').classList).toContain('ant-table');
    });

    it('should footer & title work', () => {
      fixture.detectChanges();
      expect(table.nativeElement.querySelector('.ant-table-title').innerText).toBe('Here is Title');
      expect(table.nativeElement.querySelector('.ant-table-footer').innerText).toBe('Here is Footer');
      testComponent.footer.set(false);
      testComponent.title.set(false);
      fixture.detectChanges();
      expect(table.nativeElement.querySelector('.ant-table-title')).toBeNull();
      expect(table.nativeElement.querySelector('.ant-table-footer')).toBeNull();
    });

    it('should noResult work', () => {
      testComponent.dataSet.set([]);
      fixture.detectChanges();
      expect(table.nativeElement.querySelector('.ant-table-placeholder').innerText.trim()).toBe('暂无数据');
      testComponent.noResult.set('test');
      fixture.detectChanges();
      expect(table.nativeElement.querySelector('.ant-table-placeholder').innerText).toBe('test');
    });

    it('should fixed header work', () => {
      fixture.detectChanges();
      expect(table.nativeElement.querySelector('.ant-table-scroll')).toBe(null);
      testComponent.fixHeader.set(true);
      expect(table.nativeElement.querySelector('.ant-table-scroll')).toBeDefined();
    });

    it('should width config', () => {
      fixture.detectChanges();
      expect(table.nativeElement.querySelectorAll('col').length).toBe(4);
      testComponent.widthConfig.set(['100px', '50px']);
      fixture.detectChanges();
      expect(table.nativeElement.querySelectorAll('col')[0].style.width).toBe('100px');
      expect(table.nativeElement.querySelectorAll('col')[1].style.width).toBe('50px');
    });

    it('should showQuickJumper & showSizeChanger work', () => {
      fixture.detectChanges();
      expect(table.nativeElement.querySelector('.ant-pagination-options-quick-jumper')).toBe(null);
      expect(table.nativeElement.querySelector('.ant-pagination-options-size-changer')).toBe(null);
      testComponent.showQuickJumper.set(true);
      testComponent.showSizeChanger.set(true);
      expect(table.nativeElement.querySelector('.ant-pagination-options-quick-jumper')).toBeDefined();
      expect(table.nativeElement.querySelector('.ant-pagination-options-size-changer')).toBeDefined();
    });

    it('should hideOnSinglePage work', () => {
      fixture.detectChanges();
      expect(table.nativeElement.querySelector('.ant-pagination').children.length).not.toBe(0);
      testComponent.hideOnSinglePage.set(true);
      testComponent.dataSet.set([{}]);
      fixture.detectChanges();
      expect(table.nativeElement.querySelector('.ant-pagination[hidden]')).not.toBeNull();
    });

    it('should showPagination work with nzFrontPagination and hideOnSinglePage', () => {
      fixture.detectChanges();
      expect(table.nativeElement.querySelector('.ant-pagination').children.length).not.toBe(0);
      testComponent.front.set(false);
      testComponent.hideOnSinglePage.set(true);
      testComponent.dataSet.set([{}]);
      fixture.detectChanges();
      expect(table.nativeElement.querySelector('.ant-pagination').children.length).not.toBe(0);
    });

    it('i18n', () => {
      testComponent.dataSet.set([]);
      fixture.detectChanges();
      expect(table.nativeElement.querySelector('.ant-table-placeholder').innerText.trim()).toBe('暂无数据');
      TestBed.inject(NzI18nService).setLocale(en_US);
      fixture.detectChanges();
      expect(table.nativeElement.querySelector('.ant-table-placeholder').innerText.trim()).toBe('No Data');
    });
  });

  describe('nzQueryParams', () => {
    let fixture: ComponentFixture<NzTestTableFilterQueryComponent>;
    let testComponent: NzTestTableFilterQueryComponent;

    beforeEach(() => {
      vi.useFakeTimers();
      fixture = TestBed.createComponent(NzTestTableFilterQueryComponent);
      testComponent = fixture.componentInstance;
    });

    async function renderAndClearEvents(): Promise<void> {
      fixture.detectChanges();
      await vi.runAllTimersAsync();
      testComponent.queries.length = 0;
      testComponent.pages.length = 0;
    }

    function delayNextUpdate(): void {
      // Simulate the browser delaying the first timer beyond the second one.
      const schedule = asyncScheduler.schedule.bind(asyncScheduler);
      vi.spyOn(asyncScheduler, 'schedule').mockImplementationOnce((work, _, state) => schedule(work, 10, state));
    }

    async function changeFilterBeforeQuery(from: string, to: string | null): Promise<void> {
      testComponent.setFilter(from);
      fixture.detectChanges();
      // Change the selection in the next task, before the table emits its query.
      setTimeout(() => {
        testComponent.setFilter(to);
        fixture.detectChanges();
      }, 0);
      await vi.runAllTimersAsync();
    }

    it('should skip the initial page change without a header and emit subsequent page changes', async () => {
      testComponent.showHeader.set(false);
      fixture.detectChanges();
      testComponent.pageIndex.set(2);
      fixture.detectChanges();
      await vi.runAllTimersAsync();
      expect(testComponent.queries).toEqual([]);

      testComponent.pageIndex.set(3);
      fixture.detectChanges();
      await vi.runAllTimersAsync();
      expect(testComponent.queries).toMatchObject([{ pageIndex: 3 }]);
    });

    it('should emit the preselected filter in the initial query', async () => {
      testComponent.setFilter('A');
      fixture.detectChanges();
      await vi.runAllTimersAsync();

      expect(testComponent.queries).toMatchObject([{ filter: [{ key: 'name', value: ['A'] }] }]);
    });

    it.each([
      { multiple: true, expected: ['A'] },
      { multiple: false, expected: 'A' }
    ])('should emit the initial query on rebind (nzFilterMultiple=$multiple)', async ({ multiple, expected }) => {
      testComponent.multiple.set(multiple);
      const rebind = (): void => {
        testComponent.setFilter('A');
        fixture.detectChanges();
      };

      rebind();
      setTimeout(rebind, 0);
      setTimeout(rebind, 0);
      await vi.advanceTimersByTimeAsync(0);
      await vi.advanceTimersToNextTimerAsync();

      expect(testComponent.queries).toMatchObject([{ filter: [{ key: 'name', value: expected }] }]);
    });

    it.each([
      { initial: null, next: 'B', expected: ['B'] },
      { initial: 'B', next: null, expected: [] }
    ])('should not emit A after the filter changes to $next', async ({ initial, next, expected }) => {
      testComponent.setFilter(initial);
      await renderAndClearEvents();
      await changeFilterBeforeQuery('A', next);

      expect(testComponent.queries).toMatchObject([{ filter: [{ key: 'name', value: expected }] }]);
    });

    it('should preserve the identity of array values in single selection mode', async () => {
      testComponent.multiple.set(false);
      await renderAndClearEvents();

      const first = [1];
      const second = [1];
      testComponent.filters.set([{ text: 'A', value: first, byDefault: true }]);
      fixture.detectChanges();
      setTimeout(() => {
        testComponent.filters.set([{ text: 'B', value: second, byDefault: true }]);
        fixture.detectChanges();
      }, 0);
      await vi.runAllTimersAsync();

      expect(testComponent.queries).toHaveLength(1);
      expect(testComponent.queries[0].filter[0].value).toBe(second);
    });

    it('should emit the new page with the new filter when both change together', async () => {
      await renderAndClearEvents();

      testComponent.pageIndex.set(2);
      testComponent.setFilter('A');
      fixture.detectChanges();
      await vi.runAllTimersAsync();

      expect(testComponent.queries).toMatchObject([{ pageIndex: 2, filter: [{ key: 'name', value: ['A'] }] }]);
    });

    it.each([
      { change: 'added', initial: [] },
      { change: 'replaced', initial: ['age'] }
    ])('should emit the new page with the current sort keys when a column is $change', async ({ initial }) => {
      testComponent.extraSortKeys.set(initial);
      await renderAndClearEvents();

      testComponent.pageIndex.set(2);
      testComponent.extraSortKeys.set(['city']);
      fixture.detectChanges();
      await vi.runAllTimersAsync();

      expect(testComponent.queries).toMatchObject([
        {
          pageIndex: 2,
          sort: [
            { key: 'name', value: null },
            { key: 'city', value: 'ascend' }
          ]
        }
      ]);
    });

    it('should still apply each client-side filter while the query is pending', async () => {
      testComponent.client.set(true);
      await renderAndClearEvents();

      await changeFilterBeforeQuery('A', 'B');

      expect(testComponent.pages).toEqual([['A'], ['B']]);
      expect(testComponent.queries).toMatchObject([{ filter: [{ key: 'name', value: ['B'] }] }]);
    });

    it('should apply filters in order even when their timers fire out of order', async () => {
      testComponent.client.set(true);
      await renderAndClearEvents();

      delayNextUpdate();
      await changeFilterBeforeQuery('A', 'B');

      expect(testComponent.pages).toEqual([['A'], ['B']]);
      expect(testComponent.queries).toMatchObject([{ filter: [{ key: 'name', value: ['B'] }] }]);
    });

    it('should keep a reset that ran before an earlier filter timer when the header is removed', async () => {
      testComponent.client.set(true);
      testComponent.setFilter('B');
      await renderAndClearEvents();

      delayNextUpdate();
      testComponent.setFilter('A');
      fixture.detectChanges();
      testComponent.setFilter(null);
      fixture.detectChanges();
      // Let the reset and its query run, then remove the header before the delayed timer fires.
      await vi.advanceTimersByTimeAsync(1);
      testComponent.showHeader.set(false);
      fixture.detectChanges();
      await vi.runAllTimersAsync();

      expect(testComponent.queries).toMatchObject([{ filter: [{ key: 'name', value: [] }] }]);
      expect(testComponent.pages).toEqual([['A'], ['A', 'B']]);
    });

    it('should finish applying a reset when the header is removed during the first row update', async () => {
      testComponent.client.set(true);
      testComponent.setFilter('B');
      await renderAndClearEvents();

      const table = fixture.debugElement.query(By.directive(NzTableComponent)).injector.get(NzTableComponent);
      table.nzCurrentPageDataChange.pipe(take(1)).subscribe(() => {
        testComponent.showHeader.set(false);
        fixture.detectChanges();
      });
      delayNextUpdate();
      await changeFilterBeforeQuery('A', null);

      expect(testComponent.pages).toEqual([['A'], ['A', 'B']]);
      expect(testComponent.queries).toMatchObject([{ filter: [{ key: 'name', value: [] }] }]);
    });

    it('should only emit descend when the sort order changes again before the query', async () => {
      await renderAndClearEvents();
      const header: HTMLElement = fixture.debugElement.query(By.css('.ant-table-column-has-sorters')).nativeElement;

      header.click();
      setTimeout(() => header.click(), 0);
      await vi.runAllTimersAsync();

      expect(testComponent.queries).toMatchObject([{ sort: [{ key: 'name', value: 'descend' }] }]);
    });

    it('should ignore a pending filter when the header is destroyed', async () => {
      await renderAndClearEvents();

      testComponent.setFilter('A');
      fixture.detectChanges();
      testComponent.showHeader.set(false);
      testComponent.pageIndex.set(2);
      fixture.detectChanges();
      await vi.runAllTimersAsync();

      expect(testComponent.queries).toMatchObject([{ pageIndex: 2, filter: [{ key: 'name', value: [] }] }]);
    });

    it('should discard queued filters when the header is replaced', async () => {
      testComponent.client.set(true);
      await renderAndClearEvents();

      testComponent.setFilter('A');
      fixture.detectChanges();
      testComponent.showHeader.set(false);
      fixture.detectChanges();
      testComponent.setFilter('B');
      testComponent.showHeader.set(true);
      fixture.detectChanges();
      await vi.runAllTimersAsync();

      expect(testComponent.pages).toEqual([['B']]);
      expect(testComponent.queries).toMatchObject([{ filter: [{ key: 'name', value: ['B'] }] }]);
    });

    it('should emit a page change once per subscriber when a pending filter is cancelled', async () => {
      await renderAndClearEvents();
      const injector = fixture.debugElement.query(By.directive(NzTableComponent)).injector;
      const queries: NzTableQueryParams[] = [];
      const subscription = injector.get(NzTableDataService).queryParams$.subscribe(query => queries.push(query));
      await vi.runAllTimersAsync();

      // The first listener changes the filter while the page query is being delivered.
      injector
        .get(NzTableComponent)
        .nzQueryParams.pipe(take(1))
        .subscribe(() => {
          testComponent.setFilter('A');
          fixture.detectChanges();
        });
      testComponent.pageIndex.set(2);
      fixture.detectChanges();
      await vi.advanceTimersByTimeAsync(0);
      testComponent.showHeader.set(false);
      fixture.detectChanges();
      await vi.runAllTimersAsync();
      subscription.unsubscribe();

      expect(testComponent.queries).toMatchObject([{ pageIndex: 2, filter: [{ key: 'name', value: [] }] }]);
      expect(queries).toEqual(testComponent.queries);
    });

    it.each([
      { pageIndex: 2, pageSize: 10 },
      { pageIndex: 1, pageSize: 20 }
    ])('should recover page $pageIndex of size $pageSize if the pending header update is cancelled', async page => {
      await renderAndClearEvents();

      testComponent.pageIndex.set(page.pageIndex);
      testComponent.pageSize.set(page.pageSize);
      fixture.detectChanges();
      // Destroy the header after the page query is blocked but before the filter is applied.
      setTimeout(() => {
        testComponent.showHeader.set(false);
        fixture.detectChanges();
      }, 0);
      testComponent.setFilter('A');
      fixture.detectChanges();
      await vi.runAllTimersAsync();

      expect(testComponent.queries).toMatchObject([{ ...page, filter: [{ key: 'name', value: [] }] }]);
      expect(testComponent.pages).toEqual([]);
    });
  });

  describe('scroll nz-table', () => {
    let fixture: ComponentFixture<NzTestTableScrollComponent>;
    let testComponent: NzTestTableScrollComponent;
    let table: DebugElement;

    beforeEach(() => {
      fixture = TestBed.createComponent(NzTestTableScrollComponent);
      fixture.detectChanges();
      testComponent = fixture.debugElement.componentInstance;
      table = fixture.debugElement.query(By.directive(NzTableComponent));
    });

    it('should change width affect scroll', () => {
      fixture.detectChanges();
      testComponent.width.set(1000);
      window.dispatchEvent(new Event('resize'));
      fixture.detectChanges();
      const tableBody = table.nativeElement.querySelector('.ant-table-body');
      expect(tableBody.scrollWidth).toBe(tableBody.clientWidth);
    });

    it.each([473.6, 474, 474.4])('should clear the right scroll shadow at a scroll offset of %s', async scrollLeft => {
      await sleep(0);
      const tableBody: HTMLElement = table.nativeElement.querySelector('.ant-table-body');
      const tableMain: HTMLElement = table.nativeElement.querySelector('.ant-table');
      vi.spyOn(tableBody, 'scrollWidth', 'get').mockReturnValue(1300);
      vi.spyOn(tableBody, 'clientWidth', 'get').mockReturnValue(826);
      const scrollLeftSpy = vi.spyOn(tableBody, 'scrollLeft', 'get').mockReturnValue(472.9);

      tableBody.dispatchEvent(new Event('scroll'));
      await sleep(0);
      expect(tableMain.classList).toContain('ant-table-ping-left');
      expect(tableMain.classList).toContain('ant-table-ping-right');

      scrollLeftSpy.mockReturnValue(scrollLeft);
      tableBody.dispatchEvent(new Event('scroll'));
      await sleep(0);
      expect(tableMain.classList).toContain('ant-table-ping-left');
      expect(tableMain.classList).not.toContain('ant-table-ping-right');
    });

    it('should stop syncing the header scroll position after destroy', async () => {
      await sleep(0);
      const tableHeader: HTMLElement = table.nativeElement.querySelector('.ant-table-header');
      const tableBody: HTMLElement = table.nativeElement.querySelector('.ant-table-body');
      const setHeaderScrollLeft = vi.spyOn(tableHeader, 'scrollLeft', 'set');

      tableBody.dispatchEvent(new Event('scroll'));
      expect(setHeaderScrollLeft).toHaveBeenCalledTimes(1);

      fixture.destroy();
      tableBody.dispatchEvent(new Event('scroll'));
      expect(setHeaderScrollLeft).toHaveBeenCalledTimes(1);
    });

    it('should stop syncing the fixed footer scroll position after destroy', async () => {
      testComponent.fixedFooter.set(true);
      fixture.detectChanges();
      await sleep(0);
      const tableHeader: HTMLElement = table.nativeElement.querySelector('.ant-table-header');
      const tableBody: HTMLElement = table.nativeElement.querySelector('.ant-table-body');
      const tableFoot: HTMLElement = table.nativeElement.querySelector('div.ant-table-summary');
      const setHeaderScrollLeft = vi.spyOn(tableHeader, 'scrollLeft', 'set');
      const setFootScrollLeft = vi.spyOn(tableFoot, 'scrollLeft', 'set');

      tableBody.dispatchEvent(new Event('scroll'));
      expect(setHeaderScrollLeft).toHaveBeenCalledTimes(1);
      expect(setFootScrollLeft).toHaveBeenCalledTimes(1);

      fixture.destroy();
      tableBody.dispatchEvent(new Event('scroll'));
      expect(setHeaderScrollLeft).toHaveBeenCalledTimes(1);
      expect(setFootScrollLeft).toHaveBeenCalledTimes(1);
    });
  });

  it('should wrap only fixed ellipsis cells and preserve dynamic content', async () => {
    const fixture = TestBed.createComponent(NzTestTableFixedEllipsisComponent);
    const element: HTMLElement = fixture.nativeElement;

    for (const text of ['Initial', '', 'Updated']) {
      fixture.componentInstance.text.set(text);
      fixture.detectChanges();
      await fixture.whenStable();

      const contents = element.querySelectorAll('.ant-table-cell-content');
      expect(Array.from(contents, content => content.textContent)).toEqual([text, text, text, text]);
    }
  });

  describe('double binding nz-table', () => {
    let fixture: ComponentFixture<NzTableSpecCrashComponent>;
    let testComponent: NzTableSpecCrashComponent;

    beforeEach(() => {
      fixture = TestBed.createComponent(NzTableSpecCrashComponent);
      fixture.detectChanges();
      testComponent = fixture.debugElement.componentInstance;
    });

    it('should not crash when double binding pageSize and pageIndex', () => {
      fixture.detectChanges();
      expect(testComponent.pageIndexChange).toHaveBeenCalledTimes(0);
    });
  });

  testDirectionality(() => NzTestTableBasicComponent, By.directive(NzTableComponent), 'ant-table-wrapper');

  describe('nz-table scrollbar', () => {
    let fixture: ComponentFixture<NzTestTableScrollbarComponent>;
    let testComponent: NzTestTableScrollbarComponent;
    const scrollbarWidth = measureScrollbar('vertical');

    const header = (): HTMLElement => fixture.nativeElement.querySelector('.ant-table-header');
    const body = (): HTMLElement => fixture.nativeElement.querySelector('.ant-table-body');
    const styleService = (): NzTableStyleService =>
      fixture.debugElement.query(By.directive(NzTableComponent)).injector.get(NzTableStyleService);

    /** waits for the resize observers, the `delay(0)` and the measure row debounce */
    async function settle(): Promise<void> {
      for (let i = 0; i < 4; i++) {
        fixture.detectChanges();
        await sleep(50);
      }
      fixture.detectChanges();
    }

    function lastValue<T>(source: Observable<T>): T {
      let value!: T;
      source.pipe(take(1)).subscribe(v => (value = v));
      return value;
    }

    /** the body never overflows horizontally, e.g. because of stale column widths after the scrollbar toggled */
    function expectNoHorizontalOverflow(): void {
      expect(body().scrollWidth).toBeLessThanOrEqual(body().clientWidth);
    }

    beforeEach(() => {
      fixture = TestBed.createComponent(NzTestTableScrollbarComponent);
      testComponent = fixture.componentInstance;
    });

    it('should always render the scrollbar by default', async () => {
      await settle();
      expect(body().style.overflowY).toBe('scroll');
      expect(header().style.overflowY).toBe(scrollbarWidth ? 'scroll' : 'hidden');
      expectNoHorizontalOverflow();
    });

    it('should not render the scrollbar and the header gutter when the body does not overflow', async () => {
      testComponent.scrollbar.set('auto');
      await settle();
      expect(body().style.overflowY).toBe('auto');
      expect(header().style.overflowY).toBe('hidden');
      expect(body().offsetWidth - body().clientWidth).toBe(0);
      expectNoHorizontalOverflow();
    });

    it('should render the scrollbar and the header gutter only while the body overflows', async () => {
      testComponent.scrollbar.set('auto');
      await settle();

      testComponent.data.set(createScrollbarData(30));
      await settle();
      expect(header().style.overflowY).toBe(scrollbarWidth ? 'scroll' : 'hidden');
      expectNoHorizontalOverflow();

      testComponent.data.set(createScrollbarData(3));
      await settle();
      expect(header().style.overflowY).toBe('hidden');
      expectNoHorizontalOverflow();
    });

    it('should measure the columns again when switching the mode without overflow', async () => {
      testComponent.scrollbar.set('auto');
      await settle();
      testComponent.scrollbar.set('always');
      await settle();
      expect(body().style.overflowY).toBe('scroll');
      expect(header().style.overflowY).toBe(scrollbarWidth ? 'scroll' : 'hidden');
      expectNoHorizontalOverflow();
    });

    it('should keep the gutter right when switching the mode while the body overflows', async () => {
      testComponent.data.set(createScrollbarData(30));
      testComponent.scrollbar.set('always');
      await settle();

      testComponent.scrollbar.set('auto');
      await settle();
      expect(header().style.overflowY).toBe(scrollbarWidth ? 'scroll' : 'hidden');
      expectNoHorizontalOverflow();

      testComponent.scrollbar.set('always');
      await settle();
      expect(header().style.overflowY).toBe(scrollbarWidth ? 'scroll' : 'hidden');
      expectNoHorizontalOverflow();
    });

    it('should refresh the columns when switching the global mode both ways', async () => {
      const configService = TestBed.inject(NzConfigService);
      configService.set('table', { nzScrollbar: 'auto' });
      const globalFixture = TestBed.createComponent(NzTestTableGlobalScrollbarComponent);

      const settleGlobalFixture = async (): Promise<void> => {
        for (let i = 0; i < 4; i++) {
          globalFixture.detectChanges();
          await sleep(50);
        }
        globalFixture.detectChanges();
      };

      await settleGlobalFixture();
      const getBody = (): HTMLElement => globalFixture.nativeElement.querySelector('.ant-table-body');
      const tableDebug = globalFixture.debugElement.query(By.directive(NzTableComponent));
      const globalTable = tableDebug.componentInstance as NzTableComponent<unknown>;
      const globalStyleService = tableDebug.injector.get(NzTableStyleService);
      const invalidateColWidth = vi.spyOn(globalStyleService, 'invalidateColWidth');
      const hostWidth = Math.floor(tableDebug.nativeElement.getBoundingClientRect().width);

      // overlay scrollbars in this runner: fake a 15px gutter so hostWidth$ can tell the two modes apart
      globalTable.verticalScrollBarWidth = 15;
      // baseline: 'auto' without overflow reserves no gutter
      expect(lastValue(globalStyleService.hostWidth$)).toBe(hostWidth);

      configService.set('table', { nzScrollbar: 'always' });
      await settleGlobalFixture();
      expect(globalTable.nzScrollbar).toBe('always');
      expect(invalidateColWidth).toHaveBeenCalledTimes(1);
      expect(getBody().scrollWidth).toBe(getBody().clientWidth);
      const gutter = getBody().offsetWidth - getBody().clientWidth || globalTable.verticalScrollBarWidth;
      expect(lastValue(globalStyleService.hostWidth$)).toBe(hostWidth - gutter);

      configService.set('table', { nzScrollbar: 'auto' });
      await settleGlobalFixture();
      expect(invalidateColWidth).toHaveBeenCalledTimes(2);
      expect(getBody().scrollWidth).toBe(getBody().clientWidth);
      expect(lastValue(globalStyleService.hostWidth$)).toBe(hostWidth);
    });

    it('should not restore stale column widths when the mode and nzWidthConfig change together', async () => {
      const widthFixture = TestBed.createComponent(NzTestTableScrollbarWidthConfigComponent);
      const settleWidthFixture = async (): Promise<void> => {
        for (let i = 0; i < 4; i++) {
          widthFixture.detectChanges();
          await sleep(50);
        }
        widthFixture.detectChanges();
      };
      const getBody = (): HTMLElement => widthFixture.nativeElement.querySelector('.ant-table-body');
      const getColWidths = (): string[] =>
        Array.from(getBody().querySelectorAll<HTMLElement>('col')).map(col => col.style.width);
      const tableDebug = widthFixture.debugElement.query(By.directive(NzTableComponent));
      const widthTable = tableDebug.componentInstance as NzTableComponent<unknown>;

      await settleWidthFixture();
      // the two automatic columns have been measured
      expect(getColWidths().every(width => width.endsWith('px'))).toBe(true);
      // overlay scrollbars in this runner: fake a 15px gutter so the 'always' mode reserves it
      widthTable.verticalScrollBarWidth = 15;

      // both inputs in the same change detection, as in a single click handler
      widthFixture.componentInstance.scrollbar.set('always');
      widthFixture.componentInstance.widthConfig.set(['300px', null]);
      widthFixture.detectChanges();
      // the flexible column is laid out by the browser again instead of keeping the width measured without the gutter
      expect(getColWidths()).toEqual(['300px', '']);

      await settleWidthFixture();
      expect(getBody().scrollWidth).toBe(getBody().clientWidth);
    });

    it('should measure the columns again when nzWidthConfig changes without a mode change', async () => {
      const widthFixture = TestBed.createComponent(NzTestTableScrollbarWidthConfigComponent);
      widthFixture.componentInstance.scrollbar.set('always');
      widthFixture.componentInstance.widthConfig.set([null, null]);
      const settleWidthFixture = async (): Promise<void> => {
        for (let i = 0; i < 4; i++) {
          widthFixture.detectChanges();
          await sleep(50);
        }
        widthFixture.detectChanges();
      };
      const getBody = (): HTMLElement => widthFixture.nativeElement.querySelector('.ant-table-body');
      const getColWidths = (): string[] =>
        Array.from(getBody().querySelectorAll<HTMLElement>('col')).map(col => col.style.width);

      await settleWidthFixture();
      expect(getColWidths().every(width => width.endsWith('px'))).toBe(true);

      // the flexible column must not keep the width measured while both columns were automatic
      widthFixture.componentInstance.widthConfig.set(['400px', null]);
      widthFixture.detectChanges();
      expect(getColWidths()).toEqual(['400px', '']);

      await settleWidthFixture();
      expect(getBody().scrollWidth).toBe(getBody().clientWidth);
    });

    it('should keep an explicit mode authoritative over global config', async () => {
      const configService = TestBed.inject(NzConfigService);
      testComponent.scrollbar.set('always');
      await settle();

      configService.set('table', { nzScrollbar: 'auto' });
      await settle();

      expect(body().style.overflowY).toBe('scroll');
      expect(header().style.overflowY).toBe(scrollbarWidth ? 'scroll' : 'hidden');
      expectNoHorizontalOverflow();
    });

    it('should keep the sticky column offsets when the scrollbar appears', async () => {
      testComponent.scrollbar.set('auto');
      testComponent.fixed.set(true);
      testComponent.scroll.set({ x: '800px', y: '240px' });
      await settle();
      const secondFixedCell = (): HTMLElement => header().querySelectorAll<HTMLElement>('th')[1];
      const offset = secondFixedCell().style.left;
      expect(offset).not.toBe('0px');

      testComponent.data.set(createScrollbarData(30));
      await settle();
      expect(secondFixedCell().style.left).toBe(offset);
    });

    it('should reset the scrollbar state when the vertical scroll is removed', async () => {
      testComponent.scrollbar.set('auto');
      testComponent.data.set(createScrollbarData(30));
      await settle();

      testComponent.scroll.set({});
      await settle();
      testComponent.data.set(createScrollbarData(3));
      testComponent.scroll.set({ y: '240px' });
      await settle();

      const hostWidth = Math.floor(
        fixture.debugElement.query(By.directive(NzTableComponent)).nativeElement.getBoundingClientRect().width
      );
      expect(lastValue(styleService().hostWidth$)).toBe(hostWidth);
    });
  });

  describe('nz-table virtual scroll with nzScrollbar auto', () => {
    it('should keep reserving the scrollbar width, as the viewport always shows it', async () => {
      const fixture = TestBed.createComponent(NzTestTableVirtualScrollbarComponent);
      for (let i = 0; i < 4; i++) {
        fixture.detectChanges();
        await sleep(50);
      }
      const table = fixture.debugElement.query(By.directive(NzTableComponent));
      const hostWidth = Math.floor(table.nativeElement.getBoundingClientRect().width);
      let value = 0;
      table.injector
        .get(NzTableStyleService)
        .hostWidth$.pipe(take(1))
        .subscribe(v => (value = v));
      expect(value).toBe(hostWidth - measureScrollbar('vertical'));
    });
  });
});

@Component({
  imports: [NzInputModule, NzIconModule, NzTableModule],
  template: `
    <nz-input-wrapper>
      <nz-icon nzInputPrefix nzType="search" />
      <input nz-input />
    </nz-input-wrapper>
    <nz-table [nzScroll]="scroll()" />
  `,
  encapsulation: ViewEncapsulation.None,
  styles: `
    .ant-input-affix-wrapper {
      display: inline-flex;
      padding: 4px 11px;
      background-color: #fff;
      border: 1px solid #d9d9d9;
      border-radius: 2px;
      transition: all 0.3s;
    }
  `
})
class NzTestTableWithInputWrapperComponent {
  readonly scroll = signal<{ x?: string | null; y?: string | null }>({});
}

@Component({
  imports: [NzTableInnerScrollComponent],
  template: `
    <div #tableMainElement></div>
    <nz-table-inner-scroll
      scrollY="240px"
      [tableMainElement]="tableMainElement"
      [verticalScrollBarWidth]="verticalScrollBarWidth()"
    />
  `
})
class NzTestTableInnerScrollBarWidthComponent {
  readonly verticalScrollBarWidth = signal(0);
}

@Component({
  imports: [NzTableModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nz-table
      [nzData]="data"
      [nzTotal]="client() ? data.length : 100"
      [nzFrontPagination]="client()"
      [nzPageIndex]="pageIndex()"
      [nzPageSize]="pageSize()"
      (nzQueryParams)="queries.push($event)"
      (nzCurrentPageDataChange)="pages.push($event)"
    >
      @if (showHeader()) {
        <thead>
          <tr>
            <th
              nzColumnKey="name"
              [nzSortFn]="true"
              [nzFilters]="filters()"
              [nzFilterMultiple]="multiple()"
              [nzFilterFn]="client() ? filter : true"
            >
              Name
            </th>
            @for (key of extraSortKeys(); track key) {
              <th [nzColumnKey]="key" [nzSortFn]="true" nzSortOrder="ascend">{{ key }}</th>
            }
          </tr>
        </thead>
      }
    </nz-table>
  `
})
class NzTestTableFilterQueryComponent {
  readonly data = ['A', 'B'];
  readonly client = signal(false);
  readonly pageIndex = signal(1);
  readonly pageSize = signal(10);
  readonly showHeader = signal(true);
  readonly extraSortKeys = signal<string[]>([]);
  readonly multiple = signal(true);
  readonly filters = signal<NzTableFilterList>([]);
  readonly filter = (values: string[], row: string): boolean => values.includes(row);
  readonly queries: NzTableQueryParams[] = [];
  readonly pages: Array<readonly string[]> = [];

  setFilter(selected: string | null): void {
    this.filters.set(this.data.map(value => ({ text: value, value, byDefault: value === selected })));
  }
}

@Component({
  imports: [NzTableModule],
  template: `
    <nz-table [nzData]="[]" [nzScroll]="{ x: '1100px' }">
      <thead>
        <tr>
          <th>Name</th>
        </tr>
      </thead>
      <tbody></tbody>
    </nz-table>
  `
})
class NzTestTableEmptyScrollComponent {}

@Component({
  imports: [NzTableModule],
  template: `
    <nz-table [nzData]="[{}]" [nzScroll]="{ x: '800px' }">
      <thead>
        <tr>
          <th nzLeft nzEllipsis>{{ text() }}</th>
          <th nzEllipsis>Middle</th>
          <th nzRight nzEllipsis>{{ text() }}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td nzLeft nzEllipsis>
            @if (text()) {
              <span>{{ text() }}</span>
            }
          </td>
          <td nzEllipsis>Middle</td>
          <td nzRight nzEllipsis>{{ text() }}</td>
        </tr>
      </tbody>
    </nz-table>
  `
})
class NzTestTableFixedEllipsisComponent {
  readonly text = signal('Initial');
}

interface BasicTestDataItem {
  name?: string;
  age?: string;
  address?: string;
  description?: string;
  checked?: boolean;
  expand?: boolean;
}

type NzPageSizeChangeFn = (pageSize: number) => void;

@Component({
  imports: [NzTableModule],
  template: `
    <nz-table
      #dynamicTable
      [nzScroll]="fixHeader() ? { y: '240px' } : {}"
      [(nzPageIndex)]="pageIndex"
      (nzPageIndexChange)="pageIndexChange($event)"
      [(nzPageSize)]="pageSize"
      (nzPageSizeChange)="pageSizeChange($event)"
      [nzData]="dataSet()"
      [nzBordered]="bordered()"
      [nzLoading]="loading()"
      [nzShowSizeChanger]="showSizeChanger()"
      [nzSimple]="simple()"
      [nzShowQuickJumper]="showQuickJumper()"
      [nzHideOnSinglePage]="hideOnSinglePage()"
      [nzWidthConfig]="widthConfig()"
      [nzShowPagination]="pagination()"
      [nzFrontPagination]="front()"
      [nzFooter]="footer() ? 'Here is Footer' : null"
      [nzNoResult]="noResult()"
      [nzTitle]="title() ? 'Here is Title' : null"
      [nzSize]="size()"
    >
      @if (header()) {
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Address</th>
            <th>Action</th>
          </tr>
        </thead>
      }
      <tbody>
        @for (data of dynamicTable.data; track data.age) {
          <tr>
            <td>{{ data.name }}</td>
            <td>{{ data.age }}</td>
            <td>{{ data.address }}</td>
            <td>
              <a href="#">Action 一 {{ data.name }}</a>
              <a href="#">Delete</a>
            </td>
          </tr>
        }
      </tbody>
    </nz-table>
  `
})
export class NzTestTableBasicComponent implements OnInit {
  @ViewChild(NzTableComponent, { static: false }) nzTableComponent!: NzTableComponent<BasicTestDataItem>;
  readonly pageIndex = signal(1);
  pageIndexChange = vi.fn<NzPageSizeChangeFn>();
  readonly pageSize = signal(10);
  pageSizeChange = vi.fn<NzPageSizeChangeFn>();
  readonly dataSet = signal<BasicTestDataItem[]>([]);
  readonly noResult = signal('');
  readonly showSizeChanger = signal(false);
  readonly showQuickJumper = signal(false);
  readonly hideOnSinglePage = signal(false);
  readonly bordered = signal(false);
  readonly loading = signal(false);
  readonly pagination = signal(true);
  readonly header = signal(true);
  readonly title = signal(true);
  readonly footer = signal(true);
  readonly front = signal(true);
  readonly fixHeader = signal(false);
  readonly simple = signal(false);
  readonly size = signal<NzTableSize>('small');
  readonly widthConfig = signal<string[]>([]);

  ngOnInit(): void {
    const dataSet: BasicTestDataItem[] = [];
    for (let i = 1; i <= 20; i++) {
      dataSet.push({
        name: 'John Brown',
        age: `${i}2`,
        address: `New York No. ${i} Lake Park`,
        description: `My name is John Brown, I am ${i}2 years old, living in New York No. ${i} Lake Park.`,
        checked: false,
        expand: false
      });
    }
    this.dataSet.set(dataSet);
  }
}

interface ScrollTestDataItem {
  name: string;
  age: number;
  address: string;
}

@Component({
  imports: [NzTableModule],
  template: `
    <div style="display: block;" [style.width.px]="width()">
      <nz-table #nzTable [nzData]="dataSet()" [nzPageSize]="10" [nzScroll]="{ x: '600px', y: '240px' }">
        <thead>
          <tr>
            <th>Full Name</th>
            <th>Age</th>
            <th>Column 1</th>
            <th>Column 2</th>
            <th>Column 3</th>
            <th>Column 4</th>
            <th>Column 5</th>
            <th>Column 6</th>
            <th>Column 7</th>
            <th>Column 8</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          @for (data of nzTable.data; track data) {
            <tr>
              <td>{{ data.name }}</td>
              <td>{{ data.age }}</td>
              <td>{{ data.address }}</td>
              <td>{{ data.address }}</td>
              <td>{{ data.address }}</td>
              <td>{{ data.address }}</td>
              <td>{{ data.address }}</td>
              <td>{{ data.address }}</td>
              <td>{{ data.address }}</td>
              <td>{{ data.address }}</td>
              <td>
                <a>action</a>
              </td>
            </tr>
          }
        </tbody>
        <tfoot nzSummary [nzFixed]="fixedFooter()">
          <tr>
            <td colspan="11">Summary</td>
          </tr>
        </tfoot>
      </nz-table>
    </div>
  `,
  encapsulation: ViewEncapsulation.None,
  styles: `
    @import './testing.less';
  `
})
export class NzTestTableScrollComponent implements OnInit {
  @ViewChild(NzTableComponent, { static: false }) nzTableComponent!: NzTableComponent<ScrollTestDataItem>;
  readonly dataSet = signal<ScrollTestDataItem[]>([]);
  readonly width = signal(300);
  readonly fixedFooter = signal(false);

  ngOnInit(): void {
    const dataSet: ScrollTestDataItem[] = [];
    for (let i = 0; i < 100; i++) {
      dataSet.push({
        name: `Edward King ${i}`,
        age: 32,
        address: `London, Park Lane no. ${i}`
      });
    }
    this.dataSet.set(dataSet);
  }
}

/** https://github.com/NG-ZORRO/ng-zorro-antd/issues/3004 **/
@Component({
  imports: [NzTableModule],
  template: `
    <nz-table
      #nzTable
      [nzData]="data()"
      [(nzPageIndex)]="pageIndex"
      (nzPageIndexChange)="pageIndexChange($event)"
      [(nzPageSize)]="pageSize"
    >
      <thead>
        <tr>
          <th>ID</th>
          <th>NAME</th>
        </tr>
      </thead>
      <tbody>
        @for (item of nzTable.data; track item) {
          <tr>
            <td>{{ item.id }}</td>
            <td>{{ item.name }}</td>
          </tr>
        }
      </tbody>
    </nz-table>
  `
})
export class NzTableSpecCrashComponent {
  readonly data = signal<Array<{ id: number; name: string }>>([]);
  readonly pageIndex = signal(1);
  readonly pageSize = signal(10);
  pageIndexChange = vi.fn<NzPageSizeChangeFn>();

  constructor() {
    setTimeout(() => {
      this.data.set(
        new Array(100).fill(1).map((_, i) => ({
          id: i + 1,
          name: `name ${i + 1}`
        }))
      );
    }, 1000);
  }
}

function createScrollbarData(length: number): Array<{ id: number; name: string }> {
  return Array.from({ length }, (_, i) => ({ id: i, name: `name ${i}` }));
}

@Component({
  imports: [NzTableModule],
  template: `
    <nz-table
      #nzTable
      [nzData]="data()"
      [nzScroll]="scroll()"
      [nzScrollbar]="scrollbar()"
      [nzShowPagination]="false"
      [nzFrontPagination]="false"
    >
      <thead>
        <tr>
          <th nzWidth="100px" [nzLeft]="fixed()">ID</th>
          <th nzWidth="150px" [nzLeft]="fixed()">NAME</th>
          <th>ADDRESS</th>
        </tr>
      </thead>
      <tbody>
        @for (item of nzTable.data; track item.id) {
          <tr>
            <td [nzLeft]="fixed()">{{ item.id }}</td>
            <td [nzLeft]="fixed()">{{ item.name }}</td>
            <td>address {{ item.id }}</td>
          </tr>
        }
      </tbody>
    </nz-table>
  `,
  encapsulation: ViewEncapsulation.None,
  styles: `
    @import './testing.less';

    /* the host width is read from contentRect, which is 0 for an inline element */
    nz-table {
      display: block;
    }
  `
})
export class NzTestTableScrollbarComponent {
  readonly data = signal(createScrollbarData(3));
  readonly scrollbar = signal<NzTableScrollbar>('always');
  readonly scroll = signal<{ x?: string; y?: string }>({ y: '240px' });
  readonly fixed = signal(false);
}

@Component({
  imports: [NzTableModule],
  template: `
    <div class="global-scrollbar-table">
      <nz-table [nzData]="data" [nzScroll]="{ y: '225px' }" [nzShowPagination]="false" [nzFrontPagination]="false">
        <thead>
          <tr>
            <th>ID</th>
            <th>NAME</th>
            <th>ADDRESS</th>
            <th>STATUS</th>
          </tr>
        </thead>
        <tbody>
          @for (item of data; track item.id) {
            <tr>
              <td>{{ item.id }}</td>
              <td>{{ item.name }}</td>
              <td>address {{ item.id }}</td>
              <td>active</td>
            </tr>
          }
        </tbody>
      </nz-table>
    </div>
  `,
  encapsulation: ViewEncapsulation.None,
  styles: `
    @import './testing.less';

    /* the host width is read from contentRect, which is 0 for an inline element */
    nz-table {
      display: block;
    }

    .global-scrollbar-table {
      width: 760px;
    }
  `
})
export class NzTestTableGlobalScrollbarComponent {
  readonly data = createScrollbarData(3);
}

@Component({
  imports: [NzTableModule],
  template: `
    <div class="width-config-scrollbar-table">
      <nz-table
        [nzData]="data"
        [nzScroll]="{ y: '225px' }"
        [nzScrollbar]="scrollbar()"
        [nzWidthConfig]="widthConfig()"
        [nzShowPagination]="false"
        [nzFrontPagination]="false"
      >
        <thead>
          <tr>
            <th>ID</th>
            <th>NAME</th>
          </tr>
        </thead>
        <tbody>
          @for (item of data; track item.id) {
            <tr>
              <td>{{ item.id }}</td>
              <td>{{ item.name }}</td>
            </tr>
          }
        </tbody>
      </nz-table>
    </div>
  `,
  encapsulation: ViewEncapsulation.None,
  styles: `
    @import './testing.less';

    .width-config-scrollbar-table {
      width: 600px;
    }
  `
})
export class NzTestTableScrollbarWidthConfigComponent {
  readonly data = createScrollbarData(3);
  readonly scrollbar = signal<NzTableScrollbar>('auto');
  readonly widthConfig = signal<Array<string | null>>([]);
}

@Component({
  imports: [NzTableModule],
  template: `
    <nz-table
      #nzTable
      [nzData]="data"
      [nzScroll]="{ y: '240px' }"
      nzScrollbar="auto"
      [nzVirtualItemSize]="54"
      [nzShowPagination]="false"
      [nzFrontPagination]="false"
    >
      <thead>
        <tr>
          <th>ID</th>
          <th>NAME</th>
        </tr>
      </thead>
      <tbody>
        <ng-template nz-virtual-scroll let-item>
          <tr>
            <td>{{ item.id }}</td>
            <td>{{ item.name }}</td>
          </tr>
        </ng-template>
      </tbody>
    </nz-table>
  `,
  encapsulation: ViewEncapsulation.None,
  styles: `
    @import './testing.less';

    /* the host width is read from contentRect, which is 0 for an inline element */
    nz-table {
      display: block;
    }
  `
})
export class NzTestTableVirtualScrollbarComponent {
  readonly data = createScrollbarData(100);
}
