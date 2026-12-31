/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { Directionality } from '@angular/cdk/bidi';
import { Component, signal, ViewEncapsulation } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NzResizeObserverFactory } from 'ng-zorro-antd/cdk/resize-observer';
import { provideNzNoAnimation } from 'ng-zorro-antd/core/animation';
import { provideMockDirectionality } from 'ng-zorro-antd/core/testing';
import {
  NzMasonryColumns,
  NzMasonryComponent,
  NzMasonryGutter,
  NzMasonryItem,
  NzMasonryItemDirective,
  NzMasonryLayoutItem,
  NzMasonrySemanticClassNames,
  NzMasonrySemanticStyles
} from 'ng-zorro-antd/masonry';

declare const viewport: { set(width: number): void; reset(): void };

interface CardData {
  label: string;
  height: number;
}

@Component({
  imports: [NzMasonryComponent, NzMasonryItemDirective],
  template: `
    <div [style.width.px]="width()">
      <nz-masonry
        [nzItems]="items()"
        [nzColumns]="columns()"
        [nzGutter]="gutter()"
        [nzFresh]="fresh()"
        [nzItemRender]="itemRender.templateRef"
        [nzClassNames]="classNames()"
        [nzStyles]="styles()"
        (nzLayoutChange)="layouts.push($event)"
      />
      <ng-template #itemRender="nzMasonryItem" [nzMasonryItem]="items()" let-item let-index="index" let-column="column">
        <div
          class="masonry-test-card"
          [style.height.px]="item.data.height + (index === 0 ? firstExtraHeight() : 0)"
          [attr.data-column]="column"
        >
          {{ item.data.label }}
        </div>
        @if (index === 0) {
          <img [attr.src]="imageSrc()" [style.display]="imageSrc() ? 'block' : 'none'" alt="" />
        }
      </ng-template>
    </div>
  `,
  styles: `
    @import './style/testing.less';

    .masonry-test-card {
      overflow: hidden;
    }

    .ant-masonry img {
      display: block;
      width: 100%;
    }
  `,
  encapsulation: ViewEncapsulation.None
})
class NzMasonryTestComponent {
  readonly items = signal<ReadonlyArray<NzMasonryItem<CardData>>>([]);
  readonly columns = signal<NzMasonryColumns | undefined>(undefined);
  readonly gutter = signal<NzMasonryGutter>(undefined);
  readonly width = signal(300);
  readonly fresh = signal(false);
  readonly firstExtraHeight = signal(0);
  readonly imageSrc = signal<string | null>(null);
  readonly classNames = signal<NzMasonrySemanticClassNames<CardData> | undefined>(undefined);
  readonly styles = signal<NzMasonrySemanticStyles<CardData> | undefined>(undefined);
  readonly layouts: Array<Array<NzMasonryLayoutItem<CardData>>> = [];
}

function cards(...heights: number[]): Array<NzMasonryItem<CardData>> {
  return heights.map((height, index) => ({ key: index, data: { height, label: `Card ${index}` } }));
}

describe('nz-masonry', () => {
  let fixture: ComponentFixture<NzMasonryTestComponent>;
  let component: NzMasonryTestComponent;
  let root: HTMLElement;

  const items = (): HTMLElement[] => Array.from(root.querySelectorAll<HTMLElement>('.ant-masonry-item'));
  const tops = (): number[] => items().map(item => item.getBoundingClientRect().top - root.getBoundingClientRect().top);
  const widths = (): number[] => items().map(item => item.getBoundingClientRect().width);
  const columns = (): number[] =>
    items().map(item => Number(item.querySelector('.masonry-test-card')?.getAttribute('data-column')));
  const height = (): number => root.getBoundingClientRect().height;

  async function settle(): Promise<void> {
    for (let frame = 0; frame < 4; frame++) {
      await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
      await fixture.whenStable();
    }
  }

  beforeEach(async () => {
    TestBed.configureTestingModule({
      animationsEnabled: true,
      providers: [provideMockDirectionality(), provideNzNoAnimation()]
    });
    fixture = TestBed.createComponent(NzMasonryTestComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
    root = (fixture.nativeElement as HTMLElement).querySelector('nz-masonry')!;
  });

  it('keeps fractional layout heights inside a scaled parent', async () => {
    root.parentElement!.style.transform = 'scale(0.5)';
    component.columns.set(1);
    component.items.set(cards(100.5, 100.5));
    await settle();

    expect(height()).toBe(100.5);
    expect(tops()).toEqual([0, 50.25]);
    root.parentElement!.style.transform = '';
    expect(height()).toBe(201);
    expect(tops()).toEqual([0, 100.5]);
  });

  it('disables item transitions and removes cards without a fade when animations are disabled', async () => {
    component.items.set(cards(40, 60));
    await settle();
    expect(getComputedStyle(items()[0]).transitionDuration).toBe('0s');
    expect(root.getAnimations({ subtree: true })).toHaveLength(0);

    component.items.set(cards(40));
    await fixture.whenStable();
    expect(items()).toHaveLength(1);
  });

  it('measures actual items, places them in input order and excludes the final vertical gap', async () => {
    component.columns.set(2);
    component.gutter.set([0, 10]);
    const source = cards(100, 60, 30, 40);
    component.items.set([{ ...source[0], height: 999 }, ...source.slice(1)]);

    await vi.waitFor(() => expect(height()).toBe(150));
    expect(items().map(item => item.textContent?.trim())).toEqual(['Card 0', 'Card 1', 'Card 2', 'Card 3']);
    expect(tops()).toEqual([0, 0, 70, 110]);
    expect(columns()).toEqual([0, 1, 1, 0]);
    expect(widths()).toEqual([150, 150, 150, 150]);
    expect(component.layouts).toEqual([
      component.items().map((item, index) => ({ ...item, column: [0, 1, 1, 0][index] }))
    ]);
  });

  it('defaults to three columns and zero gap, selects the first tied column and handles one column and empty data', async () => {
    component.items.set(cards(40, 40, 40, 20));
    await vi.waitFor(() => expect(columns()).toEqual([0, 1, 2, 0]));
    expect(tops()).toEqual([0, 0, 0, 40]);
    widths().forEach(width => expect(width).toBeCloseTo(100, 1));
    expect(height()).toBe(60);

    component.columns.set(1);
    component.gutter.set(5);
    await vi.waitFor(() => expect(height()).toBe(155));
    expect(tops()).toEqual([0, 45, 90, 135]);
    expect(columns()).toEqual([0, 0, 0, 0]);
    expect(widths()).toEqual([300, 300, 300, 300]);

    component.items.set([]);
    await vi.waitFor(() => expect(items()).toEqual([]));
    expect(height()).toBe(0);
    await vi.waitFor(() => expect(component.layouts.at(-1)).toEqual([]));
  });

  it('uses the highest matching viewport breakpoint, clamps a pinned column, and resolves gaps per axis', async () => {
    try {
      component.columns.set({ xs: 1, sm: 2, lg: 3 });
      component.gutter.set([
        { sm: 12, md: 20 },
        { xs: 4, md: 0 }
      ]);
      const source = cards(30, 20, 25, 10);
      component.items.set([{ ...source[0], column: 2 }, ...source.slice(1)]);
      viewport.set(1000);
      await vi.waitFor(() => expect(columns()).toEqual([2, 0, 1, 0]));
      expect(tops()).toEqual([0, 0, 0, 20]);
      expect(widths()[0]).toBeCloseTo(86.67, 1);

      viewport.set(700);
      await vi.waitFor(() => expect(columns()).toEqual([1, 0, 0, 1]));
      expect(tops()).toEqual([0, 0, 32, 42]);
      expect(widths()[0]).toBe(144);
      await vi.waitFor(() => expect(component.layouts.at(-1)?.[0].column).toBe(1));

      viewport.set(520);
      await vi.waitFor(() => expect(tops()).toEqual([0, 34, 58, 87]));
      expect(columns()).toEqual([0, 0, 0, 0]);
      expect(widths()[0]).toBe(300);

      component.columns.set({ xs: 2, lg: 3 });
      component.gutter.set({ xs: 8, md: 16 });
      viewport.set(700);
      await vi.waitFor(() => expect(tops()).toEqual([0, 0, 20, 30]));
      expect(widths()[0]).toBe(150);

      component.columns.set({ lg: 3 });
      await vi.waitFor(() => expect(widths()[0]).toBe(300));
    } finally {
      viewport.reset();
    }
  });

  it('fills the container as it grows and shrinks, and starts on the right in RTL', async () => {
    component.columns.set(2);
    component.gutter.set([20, undefined]);
    component.items.set(cards(20, 30, 10));
    await vi.waitFor(() => expect(tops()).toEqual([0, 0, 40]));
    expect(widths()).toEqual([140, 140, 140]);

    component.width.set(420);
    await vi.waitFor(() => expect(widths()).toEqual([200, 200, 200]));
    component.width.set(260);
    await vi.waitFor(() => expect(widths()).toEqual([120, 120, 120]));

    const directionality = TestBed.inject(Directionality);
    directionality.valueSignal.set('rtl');
    await fixture.whenStable();
    expect(root.classList.contains('ant-masonry-rtl')).toBe(true);
    expect(items()[0].getBoundingClientRect().right).toBe(root.getBoundingClientRect().right);
    expect(items()[1].getBoundingClientRect().left).toBe(root.getBoundingClientRect().left);
  });

  it('uses item content before the shared typed template and keeps keys and item data in the event', async () => {
    const source = cards(10, 20, 30, 40);
    component.items.set([
      { key: 1, data: source[0].data, content: 0 },
      { key: '1', data: source[1].data, content: 'Override' },
      { data: source[2].data, column: 1 },
      { data: source[3].data }
    ]);
    await vi.waitFor(() => expect(component.layouts).toHaveLength(1));
    expect(items().map(item => item.textContent?.trim())).toEqual(['0', 'Override', 'Card 2', 'Card 3']);
    expect(component.layouts[0].map(item => item.key)).toEqual([1, '1', undefined, undefined]);
    expect(component.layouts[0][2]).toEqual({ data: source[2].data, column: 1 });
    expect(items()[2].querySelector('[data-column="1"]')).not.toBeNull();
  });

  it('updates semantic object and function forms with the resolved column count', async () => {
    component.items.set(cards(20, 40));
    component.classNames.set({ root: 'custom-root', item: 'custom-item' });
    component.styles.set({ root: { height: '200px' }, item: { 'padding-top': '4px', width: '1px' } });
    await vi.waitFor(() => expect(items()).toHaveLength(2));
    widths().forEach(width => expect(width).toBeCloseTo(100, 1));
    expect(root.classList.contains('custom-root')).toBe(true);
    expect(items()[0].classList.contains('custom-item')).toBe(true);
    expect(getComputedStyle(items()[0]).paddingTop).toBe('4px');
    expect(height()).toBe(200);

    component.columns.set(2);
    component.classNames.set(({ props }) => ({ root: `cols-${props.columns}` }));
    component.styles.set(({ props }) => ({ item: { 'padding-top': `${props.columns}px` } }));
    await vi.waitFor(() => expect(height()).toBe(42));
    expect(root.classList.contains('cols-2')).toBe(true);
    expect(root.classList.contains('custom-root')).toBe(false);
  });

  it('handles keyed insertion, removal and reorder, then emits for changed data without duplicating a layout', async () => {
    const [first, second, third] = cards(50, 30, 20);
    component.columns.set(2);
    component.items.set([first, second]);
    await vi.waitFor(() => expect(component.layouts).toHaveLength(1));
    const originalElement = items()[0];

    component.items.set([third, first, second]);
    await vi.waitFor(() => expect(component.layouts.at(-1)?.map(item => item.key)).toEqual([2, 0, 1]));
    expect(items()[1]).toBe(originalElement);
    expect(columns()).toEqual([0, 1, 0]);

    component.items.set([second, first]);
    await vi.waitFor(() => expect(component.layouts.at(-1)?.map(item => item.key)).toEqual([1, 0]));
    expect(items()[1]).toBe(originalElement);
    const emissionCount = component.layouts.length;

    component.items.set([{ ...second, data: { ...second.data } }, { ...first }]);
    component.width.set(320);
    await settle();
    expect(component.layouts).toHaveLength(emissionCount);

    component.items.set([{ ...second, data: { label: 'Updated', height: 30 } }, first]);
    await vi.waitFor(() => expect(component.layouts).toHaveLength(emissionCount + 1));
    expect(component.layouts.at(-1)?.[0].data.label).toBe('Updated');
  });

  it('remeasures wrapping content when container width changes with fresh disabled', async () => {
    component.columns.set(2);
    component.items.set([
      { key: 'wide', data: { label: 'one two three four five six seven eight nine ten', height: 0 } }
    ]);
    await vi.waitFor(() => expect(component.layouts).toHaveLength(1));
    const card = items()[0].querySelector<HTMLElement>('.masonry-test-card')!;
    card.style.height = 'auto';
    component.width.set(280);
    await vi.waitFor(() => expect(height()).toBeGreaterThan(0));
    const wideHeight = height();
    component.width.set(100);
    await vi.waitFor(() => expect(height()).toBeGreaterThan(wideHeight));
    expect(height()).toBe(items()[0].getBoundingClientRect().height);
    expect(component.layouts).toHaveLength(1);
  });

  it('remeasures a loaded image when fresh is disabled', async () => {
    component.columns.set(2);
    component.items.set(cards(20, 30, 40));
    await vi.waitFor(() => expect(height()).toBe(60));
    component.imageSrc.set(
      'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="150" height="50"%3E%3C/svg%3E'
    );
    await vi.waitFor(() => expect(height()).toBe(70));
    expect(tops()).toEqual([0, 0, 30]);
    expect(columns()).toEqual([0, 1, 1]);
    expect(component.layouts).toHaveLength(2);
  });

  it('only observes asynchronous child resizes with fresh enabled and settles without ResizeObserver errors', async () => {
    const resizeErrors: string[] = [];
    const recordError = ({ message }: ErrorEvent): void => {
      if (message.includes('ResizeObserver')) {
        resizeErrors.push(message);
      }
    };
    window.addEventListener('error', recordError);
    try {
      component.columns.set(1);
      component.items.set(cards(20, 30));
      await vi.waitFor(() => expect(height()).toBe(50));
      await settle();
      component.firstExtraHeight.set(40);
      await settle();
      expect(height()).toBe(50);

      component.fresh.set(true);
      await vi.waitFor(() => expect(height()).toBe(90));
      component.firstExtraHeight.set(10);
      await vi.waitFor(() => expect(height()).toBe(60));
      await settle();
      expect(component.layouts).toHaveLength(1);

      component.fresh.set(false);
      await settle();
      component.firstExtraHeight.set(50);
      await settle();
      expect(height()).toBe(60);
      expect(resizeErrors).toEqual([]);
    } finally {
      window.removeEventListener('error', recordError);
    }
  });

  it('disconnects an observer and cancels a pending image measurement on destroy', async () => {
    const factory = TestBed.inject(NzResizeObserverFactory);
    const nativeCreate = factory.create.bind(factory);
    const disconnect = vi.fn();
    vi.spyOn(factory, 'create').mockImplementation(callback => {
      const observer = nativeCreate(callback)!;
      const nativeDisconnect = observer.disconnect.bind(observer);
      vi.spyOn(observer, 'disconnect').mockImplementation(() => {
        disconnect();
        nativeDisconnect();
      });
      return observer;
    });
    fixture.destroy();
    fixture = TestBed.createComponent(NzMasonryTestComponent);
    component = fixture.componentInstance;
    component.fresh.set(true);
    component.items.set(cards(20, 30));
    await fixture.whenStable();
    const image = (fixture.nativeElement as HTMLElement).querySelector('img')!;
    image.dispatchEvent(new Event('load'));
    fixture.destroy();
    await new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
    expect(disconnect).toHaveBeenCalledOnce();
    expect(component.layouts).toEqual([]);
  });
});
