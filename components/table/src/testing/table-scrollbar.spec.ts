/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { Component, signal, ViewChild } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Subject } from 'rxjs';

import { vi } from 'vitest';

import { NzResizeObserver } from 'ng-zorro-antd/cdk/resize-observer';
import { NzTableComponent, NzTableModule } from 'ng-zorro-antd/table';

describe('nz-table scrollbar remount', () => {
  it('should remeasure scrollbar width after zero on remount and update expanded row without another resize', async () => {
    let scrollbarWidth = 0;

    vi.spyOn(document.body, 'appendChild').mockImplementation(<T extends Node>(node: T): T => {
      if (node instanceof HTMLElement && node.classList.contains('scroll-div-append-to-body')) {
        Object.defineProperty(node, 'offsetWidth', { configurable: true, value: 50 });
        Object.defineProperty(node, 'clientWidth', { configurable: true, value: 50 - scrollbarWidth });
      }
      return HTMLElement.prototype.appendChild.call(document.body, node) as T;
    });

    const resizeEntries$ = new Subject<ResizeObserverEntry[]>();
    TestBed.configureTestingModule({
      providers: [
        {
          provide: NzResizeObserver,
          useValue: {
            observe: () => resizeEntries$
          }
        }
      ]
    });

    const getVerticalScrollBarWidth = <T>(table: NzTableComponent<T>): number => table.verticalScrollBarWidth;

    const firstFixture = TestBed.createComponent(NzTestTableExpandedScrollComponent);
    firstFixture.detectChanges();
    const firstTableEl: HTMLElement = firstFixture.nativeElement.querySelector('nz-table');
    resizeEntries$.next([
      { target: firstTableEl, contentRect: { width: 600 } as DOMRectReadOnly } as unknown as ResizeObserverEntry
    ]);
    firstFixture.detectChanges();

    expect(getVerticalScrollBarWidth(firstFixture.componentInstance.table)).toBe(0);
    expect((firstFixture.nativeElement.querySelector('.ant-table-header') as HTMLElement).style.overflowY).toBe(
      'hidden'
    );
    expect((firstFixture.nativeElement.querySelector('.ant-table-expanded-row-fixed') as HTMLElement).style.width).toBe(
      '600px'
    );

    firstFixture.destroy();

    scrollbarWidth = 15;
    const secondFixture = TestBed.createComponent(NzTestTableExpandedScrollComponent);
    // Start with scrollX only so resize arrives before scrollY triggers deferred measurement
    secondFixture.componentInstance.scroll.set({ x: '900px' });
    secondFixture.detectChanges();
    const secondTableEl: HTMLElement = secondFixture.nativeElement.querySelector('nz-table');
    resizeEntries$.next([
      { target: secondTableEl, contentRect: { width: 600 } as DOMRectReadOnly } as unknown as ResizeObserverEntry
    ]);
    secondFixture.detectChanges();
    expect(
      (secondFixture.nativeElement.querySelector('.ant-table-expanded-row-fixed') as HTMLElement).style.width
    ).toBe('600px');

    // Enable scrollY without emitting another resize event
    secondFixture.componentInstance.scroll.set({ x: '900px', y: '150px' });
    secondFixture.detectChanges();
    await secondFixture.whenStable();

    expect(getVerticalScrollBarWidth(secondFixture.componentInstance.table)).toBe(15);
    expect((secondFixture.nativeElement.querySelector('.ant-table-header') as HTMLElement).style.overflowY).toBe(
      'scroll'
    );
    expect(
      (secondFixture.nativeElement.querySelector('.ant-table-expanded-row-fixed') as HTMLElement).style.width
    ).toBe('585px');

    // Disable scrollY without emitting another resize event
    secondFixture.componentInstance.scroll.set({ x: '900px' });
    secondFixture.detectChanges();
    await secondFixture.whenStable();

    expect(
      (secondFixture.nativeElement.querySelector('.ant-table-expanded-row-fixed') as HTMLElement).style.width
    ).toBe('600px');

    // Re-enable scrollY without emitting another resize event
    secondFixture.componentInstance.scroll.set({ x: '900px', y: '150px' });
    secondFixture.detectChanges();
    await secondFixture.whenStable();

    expect(
      (secondFixture.nativeElement.querySelector('.ant-table-expanded-row-fixed') as HTMLElement).style.width
    ).toBe('585px');

    secondFixture.destroy();
  });
});

@Component({
  imports: [NzTableModule],
  template: `
    <div style="width: 600px;">
      <nz-table #nzTable [nzData]="data" [nzScroll]="scroll()">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Address</th>
          </tr>
        </thead>
        <tbody>
          @for (item of nzTable.data; track item.id) {
            <tr>
              <td>{{ item.name }}</td>
              <td>{{ item.age }}</td>
              <td>{{ item.address }}</td>
            </tr>
            <tr [nzExpand]="item.id === 0">
              <span>Expanded {{ item.name }}</span>
            </tr>
          }
        </tbody>
      </nz-table>
    </div>
  `
})
class NzTestTableExpandedScrollComponent {
  @ViewChild(NzTableComponent, { static: true }) table!: NzTableComponent<{
    id: number;
    name: string;
    age: number;
    address: string;
  }>;
  readonly scroll = signal<{ x?: string | null; y?: string | null }>({ x: '900px', y: '150px' });
  readonly data = Array.from({ length: 10 }, (_, id) => ({
    id,
    name: `Edward King ${id}`,
    age: 32,
    address: `London, Park Lane no. ${id}`
  }));
}
