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
import { asyncScheduler, Subject, take } from 'rxjs';

import { vi } from 'vitest';

import { NzResizeObserver } from 'ng-zorro-antd/cdk/resize-observer';
import { sleep, testDirectionality, updateNonSignalsInput } from 'ng-zorro-antd/core/testing';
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
  NzTableSize,
  NzTableSortOrder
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

    it('should emit when a single selection moves to another option with an equal array value', async () => {
      testComponent.multiple.set(false);
      testComponent.filters.set([{ text: 'A', value: [1], byDefault: true }]);
      await renderAndClearEvents();

      const second = [1];
      testComponent.filters.set([{ text: 'B', value: second, byDefault: true }]);
      fixture.detectChanges();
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

  describe('nzQueryParams', () => {
    let fixture: ComponentFixture<NzTestTableQueryParamsComponent>;
    let testComponent: NzTestTableQueryParamsComponent;
    let table: DebugElement;

    // nzQueryParams goes through `delay(0)` and then `debounceTime(0)` in the data service,
    // and zoneless `whenStable()` does not wait for timers, so wait explicitly.
    const waitForQueryParams = (): Promise<void> => updateNonSignalsInput(fixture, 50);

    beforeEach(async () => {
      fixture = TestBed.createComponent(NzTestTableQueryParamsComponent);
      testComponent = fixture.componentInstance;
      table = fixture.debugElement.query(By.directive(NzTableComponent));
      fixture.detectChanges();
      await waitForQueryParams();
    });

    // Test for #9703
    it('should not emit when columns change without changing sort or filter', async () => {
      expect(testComponent.queryParams).toHaveBeenCalledTimes(1);

      testComponent.columns.set([{ key: 'age', type: 'key' }]);
      fixture.detectChanges();
      await waitForQueryParams();
      expect(testComponent.queryParams).toHaveBeenCalledTimes(1);

      testComponent.columns.set([
        { key: 'age', type: 'key' },
        { key: 'address', type: 'sort' },
        { key: 'gender', type: 'filter' }
      ]);
      fixture.detectChanges();
      await waitForQueryParams();
      expect(testComponent.queryParams).toHaveBeenCalledTimes(1);

      testComponent.columns.set([]);
      fixture.detectChanges();
      await waitForQueryParams();
      expect(testComponent.queryParams).toHaveBeenCalledTimes(1);
    });

    it('should emit when the sort order changes or the sorted column is removed', async () => {
      testComponent.columns.set([{ key: 'address', type: 'sort' }]);
      fixture.detectChanges();
      await waitForQueryParams();
      expect(testComponent.queryParams).toHaveBeenCalledTimes(1);

      table.nativeElement.querySelectorAll('.ant-table-column-has-sorters')[1].click();
      fixture.detectChanges();
      await waitForQueryParams();
      expect(testComponent.queryParams).toHaveBeenCalledTimes(2);
      expect(testComponent.queryParams).toHaveBeenLastCalledWith(
        expect.objectContaining({
          sort: [
            { key: 'name', value: null },
            { key: 'address', value: 'ascend' }
          ]
        })
      );

      testComponent.columns.set([]);
      fixture.detectChanges();
      await waitForQueryParams();
      expect(testComponent.queryParams).toHaveBeenCalledTimes(3);
      expect(testComponent.queryParams).toHaveBeenLastCalledWith(
        expect.objectContaining({ sort: [{ key: 'name', value: null }] })
      );
    });

    it('should emit when a column with an active filter is removed', async () => {
      testComponent.filters.set([{ text: 'male', value: 'male', byDefault: true }]);
      testComponent.columns.set([{ key: 'gender', type: 'filter' }]);
      fixture.detectChanges();
      await waitForQueryParams();
      expect(testComponent.queryParams).toHaveBeenCalledTimes(2);
      expect(testComponent.queryParams).toHaveBeenLastCalledWith(
        expect.objectContaining({ filter: [{ key: 'gender', value: ['male'] }] })
      );

      testComponent.columns.set([]);
      fixture.detectChanges();
      await waitForQueryParams();
      expect(testComponent.queryParams).toHaveBeenCalledTimes(3);
      expect(testComponent.queryParams).toHaveBeenLastCalledWith(expect.objectContaining({ filter: [] }));
    });

    // The emitted params list sorts in column order and do not carry the priority
    it('should not emit when only the priority of an active sort changes', async () => {
      testComponent.columns.set([
        { key: 'age', type: 'sort', sortOrder: 'ascend', sortPriority: 1 },
        { key: 'address', type: 'sort', sortOrder: 'descend', sortPriority: 2 }
      ]);
      fixture.detectChanges();
      await waitForQueryParams();
      expect(testComponent.queryParams).toHaveBeenCalledTimes(2);

      testComponent.columns.set([
        { key: 'age', type: 'sort', sortOrder: 'ascend', sortPriority: 2 },
        { key: 'address', type: 'sort', sortOrder: 'descend', sortPriority: 1 }
      ]);
      fixture.detectChanges();
      await waitForQueryParams();
      expect(testComponent.queryParams).toHaveBeenCalledTimes(2);
    });

    it('should not emit when nzFilters is replaced with the same default selection', async () => {
      testComponent.columns.set([{ key: 'gender', type: 'filter' }]);
      fixture.detectChanges();
      await waitForQueryParams();
      expect(testComponent.queryParams).toHaveBeenCalledTimes(1);

      testComponent.filters.set([{ text: 'male', value: 'male', byDefault: true }]);
      fixture.detectChanges();
      await waitForQueryParams();
      expect(testComponent.queryParams).toHaveBeenCalledTimes(2);
      expect(testComponent.queryParams).toHaveBeenLastCalledWith(
        expect.objectContaining({ filter: [{ key: 'gender', value: ['male'] }] })
      );

      testComponent.filters.set([{ text: 'male', value: 'male', byDefault: true }]);
      fixture.detectChanges();
      await waitForQueryParams();
      expect(testComponent.queryParams).toHaveBeenCalledTimes(2);
    });
  });

  testDirectionality(() => NzTestTableBasicComponent, By.directive(NzTableComponent), 'ant-table-wrapper');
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

interface QueryParamsTestColumn {
  key: string;
  type: 'key' | 'sort' | 'filter';
  sortOrder?: NzTableSortOrder;
  sortPriority?: number;
}

/** https://github.com/NG-ZORRO/ng-zorro-antd/issues/9703 **/
@Component({
  imports: [NzTableModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nz-table [nzFrontPagination]="false" (nzQueryParams)="queryParams($event)">
      <thead>
        <tr>
          <th nzColumnKey="name" [nzSortFn]="true">Name</th>
          @for (col of columns(); track col.key) {
            @switch (col.type) {
              @case ('sort') {
                <th
                  [nzColumnKey]="col.key"
                  [nzSortFn]="true"
                  [nzSortOrder]="col.sortOrder ?? null"
                  [nzSortPriority]="col.sortPriority ?? false"
                >
                  {{ col.key }}
                </th>
              }
              @case ('filter') {
                <th [nzColumnKey]="col.key" [nzFilters]="filters()" [nzFilterFn]="true">{{ col.key }}</th>
              }
              @default {
                <th [nzColumnKey]="col.key">{{ col.key }}</th>
              }
            }
          }
        </tr>
      </thead>
    </nz-table>
  `
})
export class NzTestTableQueryParamsComponent {
  queryParams = vi.fn<(params: NzTableQueryParams) => void>();
  readonly columns = signal<QueryParamsTestColumn[]>([]);
  readonly filters = signal<NzTableFilterList>([{ text: 'male', value: 'male' }]);
}
