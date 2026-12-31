/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { DestroyRef, inject, Injectable } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BehaviorSubject, Observable, Subject, Subscription, combineLatest, merge } from 'rxjs';
import {
  debounceTime,
  delay,
  distinctUntilChanged,
  filter,
  finalize,
  map,
  mergeMap,
  share,
  skip,
  switchMap,
  tap
} from 'rxjs/operators';

import { arraysEqual } from 'ng-zorro-antd/core/util';

import {
  NzCustomColumn,
  NzTableFilterFn,
  NzTableFilterValue,
  NzTableQueryParams,
  NzTableSortFn,
  NzTableSortOrder
} from './table.types';

type CalcOperators<T> = Array<{
  key?: string;
  sortFn: NzTableSortFn<T> | null | boolean;
  sortOrder: NzTableSortOrder;
  filterFn: NzTableFilterFn<T> | null | boolean;
  filterValue: NzTableFilterValue;
  /** @internal */
  filterMultiple?: boolean;
  sortPriority: number | boolean;
}>;
type CalcOperator<T> = CalcOperators<T>[number];

function isResetFilterValue(value: NzTableFilterValue): boolean {
  return value === null || value === undefined || (Array.isArray(value) && value.length === 0);
}

// Only a multi-select uses an array as the selection list. A single option may itself be an array.
function isSameFilterValue<T>(previous: CalcOperator<T>, current: CalcOperator<T>): boolean {
  return (
    previous.filterValue === current.filterValue ||
    (!!previous.filterMultiple &&
      !!current.filterMultiple &&
      Array.isArray(previous.filterValue) &&
      Array.isArray(current.filterValue) &&
      arraysEqual(previous.filterValue, current.filterValue))
  );
}

function isActiveSort<T>(item: CalcOperator<T>): boolean {
  return !!item.sortFn && item.sortOrder !== null;
}

function isActiveFilter<T>(item: CalcOperator<T>): boolean {
  return !!item.filterFn && !isResetFilterValue(item.filterValue);
}

/**
 * Only what the emitted `NzTableQueryParams` tells a server-side query is compared: page, active sort
 * orders and non-reset filter values. Showing or hiding a column without an active sort or filter is
 * therefore not a change and does not emit `nzQueryParams`. Neither is a change of `nzSortPriority`,
 * which the params do not carry.
 */
function isSameQuery<T>(
  [previousPageIndex, previousPageSize, previousListOfCalc]: [number, number, CalcOperators<T>],
  [pageIndex, pageSize, listOfCalc]: [number, number, CalcOperators<T>]
): boolean {
  const previousSort = previousListOfCalc.filter(isActiveSort);
  const currentSort = listOfCalc.filter(isActiveSort);
  const previousFilter = previousListOfCalc.filter(isActiveFilter);
  const currentFilter = listOfCalc.filter(isActiveFilter);
  return (
    previousPageIndex === pageIndex &&
    previousPageSize === pageSize &&
    previousSort.length === currentSort.length &&
    previousSort.every(
      (item, index) => item.key === currentSort[index].key && item.sortOrder === currentSort[index].sortOrder
    ) &&
    previousFilter.length === currentFilter.length &&
    previousFilter.every(
      (item, index) => item.key === currentFilter[index].key && isSameFilterValue(item, currentFilter[index])
    )
  );
}

@Injectable()
export class NzTableDataService<T> {
  private destroyRef = inject(DestroyRef);
  private pageIndex$ = new BehaviorSubject<number>(1);
  private frontPagination$ = new BehaviorSubject<boolean>(true);
  private pageSize$ = new BehaviorSubject<number>(10);
  private listOfData$ = new BehaviorSubject<readonly T[]>([]);
  private readonly pendingCalcOperators: Array<CalcOperators<T>> = [];
  private calcOperatorSubscription?: Subscription;
  private queryBlocked = false;
  private readonly recheckQuery$ = new Subject<void>();
  listOfCustomColumn$ = new BehaviorSubject<NzCustomColumn[]>([]);
  pageIndexDistinct$ = this.pageIndex$.pipe(distinctUntilChanged());
  pageSizeDistinct$ = this.pageSize$.pipe(distinctUntilChanged());
  listOfCalcOperator$ = new BehaviorSubject<CalcOperators<T>>([]);
  queryParams$: Observable<NzTableQueryParams> = combineLatest([
    this.pageIndexDistinct$,
    this.pageSizeDistinct$,
    merge(this.listOfCalcOperator$, this.recheckQuery$.pipe(map(() => this.listOfCalcOperator$.value)))
  ]).pipe(
    debounceTime(0),
    skip(1),
    filter(([, , operators]) => {
      this.queryBlocked = !this.isQueryCurrent(operators);
      return !this.queryBlocked;
    }),
    distinctUntilChanged(isSameQuery),
    // Decide whether to defer a query once for all subscribers.
    share(),
    map(([pageIndex, pageSize, listOfCalc]) => ({
      pageIndex,
      pageSize,
      sort: listOfCalc
        .filter(item => item.sortFn)
        .map(item => ({
          key: item.key!,
          value: item.sortOrder
        })),
      filter: listOfCalc
        .filter(item => item.filterFn)
        .map(item => ({
          key: item.key!,
          value: item.filterValue
        }))
    }))
  );
  private listOfDataAfterCalc$ = combineLatest([this.listOfData$, this.listOfCalcOperator$]).pipe(
    map(([listOfData, listOfCalcOperator]) => {
      let listOfDataAfterCalc = [...listOfData];
      const listOfFilterOperator = listOfCalcOperator.filter(
        item => !isResetFilterValue(item.filterValue) && typeof item.filterFn === 'function'
      );
      for (const item of listOfFilterOperator) {
        const { filterFn, filterValue } = item;
        listOfDataAfterCalc = listOfDataAfterCalc.filter(data => (filterFn as NzTableFilterFn<T>)(filterValue, data));
      }
      const listOfSortOperator = listOfCalcOperator
        .filter(item => item.sortOrder !== null && typeof item.sortFn === 'function')
        .sort((a, b) => +b.sortPriority - +a.sortPriority);
      if (listOfCalcOperator.length) {
        listOfDataAfterCalc.sort((record1, record2) => {
          for (const item of listOfSortOperator) {
            const { sortFn, sortOrder } = item;
            if (sortFn && sortOrder) {
              const compareResult = (sortFn as NzTableSortFn<T>)(record1, record2, sortOrder);
              if (compareResult !== 0) {
                return sortOrder === 'ascend' ? compareResult : -compareResult;
              }
            }
          }
          return 0;
        });
      }
      return listOfDataAfterCalc;
    })
  );
  private listOfFrontEndCurrentPageData$ = combineLatest([
    this.pageIndexDistinct$,
    this.pageSizeDistinct$,
    this.listOfDataAfterCalc$
  ]).pipe(
    takeUntilDestroyed(this.destroyRef),
    filter(value => {
      const [pageIndex, pageSize, listOfData] = value;
      const maxPageIndex = pageSize > 0 ? Math.ceil(listOfData.length / pageSize) || 1 : 1;
      return pageIndex <= maxPageIndex;
    }),
    map(([pageIndex, pageSize, listOfData]) =>
      pageSize > 0 ? listOfData.slice((pageIndex - 1) * pageSize, pageIndex * pageSize) : listOfData
    )
  );
  listOfCurrentPageData$ = this.frontPagination$.pipe(
    switchMap(pagination => (pagination ? this.listOfFrontEndCurrentPageData$ : this.listOfDataAfterCalc$))
  );
  total$ = this.frontPagination$.pipe(
    switchMap(pagination => (pagination ? this.listOfDataAfterCalc$ : this.listOfData$)),
    map(list => list.length),
    distinctUntilChanged()
  );

  /** @internal */
  bindCalcOperators(operators$: Observable<CalcOperators<T>>, headerDestroyRef: DestroyRef): void {
    this.calcOperatorSubscription?.unsubscribe();
    this.calcOperatorSubscription = operators$
      .pipe(
        tap(operators => this.pendingCalcOperators.push(operators)),
        delay(0),
        // Cancel pending timers, but let mergeMap finish the batch if a row update destroys the header.
        takeUntilDestroyed(headerDestroyRef),
        // Timers can fire out of order. Apply all updates through the one that is ready.
        // A late timer for an update already applied yields an empty array.
        mergeMap(ready => this.pendingCalcOperators.splice(0, this.pendingCalcOperators.indexOf(ready) + 1)),
        finalize(() => {
          this.pendingCalcOperators.length = 0;
          // A removed header cannot finish the update that was holding back a page query.
          if (this.queryBlocked) {
            this.queryBlocked = false;
            this.recheckQuery$.next();
          }
        })
      )
      .subscribe(operators => this.listOfCalcOperator$.next(operators));
  }

  private isQueryCurrent(operators: CalcOperators<T>): boolean {
    const pending = this.pendingCalcOperators.at(-1);
    if (!pending) {
      return true;
    }

    if (operators.length !== pending.length) {
      return false;
    }

    return operators.every((current, index) => {
      const next = pending[index];
      if (current.key !== next.key || !!current.sortFn !== !!next.sortFn || !!current.filterFn !== !!next.filterFn) {
        return false;
      }
      if (current.sortFn && current.sortOrder !== next.sortOrder) {
        return false;
      }
      return !current.filterFn || isSameFilterValue(current, next);
    });
  }

  updatePageSize(size: number): void {
    this.pageSize$.next(size);
  }
  updateFrontPagination(pagination: boolean): void {
    this.frontPagination$.next(pagination);
  }
  updatePageIndex(index: number): void {
    this.pageIndex$.next(index);
  }
  updateListOfData(list: readonly T[]): void {
    this.listOfData$.next(list);
  }
  updateListOfCustomColumn(list: NzCustomColumn[]): void {
    this.listOfCustomColumn$.next(list);
  }
}
