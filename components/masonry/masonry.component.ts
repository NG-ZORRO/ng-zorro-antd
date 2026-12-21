/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { Directionality } from '@angular/cdk/bidi';
import { Platform } from '@angular/cdk/platform';
import { NgTemplateOutlet } from '@angular/common';
import {
  afterNextRender,
  afterRenderEffect,
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  input,
  NgZone,
  output,
  Renderer2,
  signal,
  TemplateRef,
  untracked,
  viewChildren
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';

import { NzResizeObserverFactory } from 'ng-zorro-antd/cdk/resize-observer';
import { isAnimationEnabled } from 'ng-zorro-antd/core/animation';
import { gridResponsiveMap, NzBreakpointService } from 'ng-zorro-antd/core/services';
import { arraysEqual, isTemplateRef } from 'ng-zorro-antd/core/util';

import { masonryItemsEqual, placeMasonryItems, resolveMasonryValue } from './masonry-layout';
import {
  NzMasonryColumns,
  NzMasonryGap,
  NzMasonryGutter,
  NzMasonryItem,
  NzMasonryItemContext,
  NzMasonryLayoutItem,
  NzMasonrySemanticClassNames,
  NzMasonrySemanticContext,
  NzMasonrySemanticStyles
} from './typings';

interface MasonryMeasurementTarget<T> {
  items: ReadonlyArray<NzMasonryItem<T>>;
  elements: ReadonlyArray<ElementRef<HTMLElement>>;
}

interface MasonryMeasurement<T> {
  target: MasonryMeasurementTarget<T>;
  heights: number[];
}

function itemTrackKey(item: NzMasonryItem, index: number): string | number {
  return item.key == null ? `index:${index}` : typeof item.key === 'string' ? `key:${item.key}` : item.key;
}

@Component({
  selector: 'nz-masonry',
  exportAs: 'nzMasonry',
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'ant-masonry',
    '[class.ant-masonry-rtl]': 'dir() === "rtl"',
    '[class]': 'semanticClasses()?.root',
    '[style]': 'rootStyle()'
  },
  template: `
    @for (item of renderedItems(); track item.trackKey) {
      <div
        #itemElement
        class="ant-masonry-item"
        [class]="semanticClasses()?.item"
        [style]="item.style"
        [style.transition]="animationEnabled() ? null : 'none'"
        [animate.enter]="animationEnabled() ? 'ant-masonry-item-enter' : []"
        [animate.leave]="animationEnabled() ? 'ant-masonry-item-leave' : []"
      >
        @if (item.template) {
          <ng-container [ngTemplateOutlet]="item.template" [ngTemplateOutletContext]="item.context" />
        } @else {
          {{ item.text }}
        }
      </div>
    }
  `
})
export class NzMasonryComponent<T = unknown> {
  readonly nzItems = input<ReadonlyArray<NzMasonryItem<T>>>([]);
  readonly nzColumns = input<NzMasonryColumns>();
  readonly nzGutter = input<NzMasonryGutter>(0);
  readonly nzFresh = input(false, { transform: booleanAttribute });
  readonly nzItemRender = input<TemplateRef<NzMasonryItemContext<T>>>();
  readonly nzClassNames = input<NzMasonrySemanticClassNames<T>>();
  readonly nzStyles = input<NzMasonrySemanticStyles<T>>();
  readonly nzLayoutChange = output<Array<NzMasonryLayoutItem<T>>>();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly destroyRef = inject(DestroyRef);
  private readonly renderer = inject(Renderer2);
  private readonly zone = inject(NgZone);
  private readonly platform = inject(Platform);
  private readonly breakpointService = inject(NzBreakpointService);
  private readonly observerFactory = inject(NzResizeObserverFactory);
  protected readonly dir = inject(Directionality).valueSignal;
  protected readonly animationEnabled = isAnimationEnabled(() => true);

  private readonly screens = this.platform.isBrowser
    ? toSignal(this.breakpointService.subscribe(gridResponsiveMap, true))
    : signal(undefined);
  private readonly itemElements = viewChildren<ElementRef<HTMLElement>>('itemElement');
  private readonly measurement = signal<MasonryMeasurement<T> | undefined>(undefined);
  private renderedTarget: MasonryMeasurementTarget<T> | undefined;
  private frame: number | undefined;
  private previousLayout: Array<NzMasonryLayoutItem<T>> = [];

  private readonly columnCount = computed(() => {
    const input = this.nzColumns();
    const columns =
      resolveMasonryValue(input, this.screens() ?? {}) ?? (typeof input === 'object' ? (input.xs ?? 1) : 3);
    return Number.isFinite(columns) && columns > 0 ? Math.max(1, Math.trunc(columns)) : 3;
  });

  private readonly gutter = computed(() => {
    const value = this.nzGutter();
    const [horizontal, vertical]: readonly [NzMasonryGap, NzMasonryGap] =
      typeof value === 'number' || value === undefined || !('length' in value) ? [value, undefined] : value;
    const screens = this.screens() ?? {};
    const x = resolveMasonryValue(horizontal, screens) ?? 0;
    return { x, y: resolveMasonryValue(vertical, screens) ?? x };
  });

  private readonly semanticContext = computed<NzMasonrySemanticContext<T>>(() => ({
    props: {
      columns: this.columnCount(),
      gutter: this.nzGutter(),
      fresh: this.nzFresh(),
      items: this.nzItems(),
      itemRender: this.nzItemRender()
    }
  }));

  protected readonly semanticClasses = computed(() => {
    const value = this.nzClassNames();
    return typeof value === 'function' ? value(this.semanticContext()) : value;
  });

  private readonly semanticStyles = computed(() => {
    const value = this.nzStyles();
    return typeof value === 'function' ? value(this.semanticContext()) : value;
  });

  private readonly horizontalGutter = computed(() => this.gutter().x);
  private readonly measurementTarget = computed<MasonryMeasurementTarget<T>>(() => {
    // These inputs can change the size of the rendered item wrappers.
    this.columnCount();
    this.horizontalGutter();
    this.semanticClasses();
    this.semanticStyles();
    this.nzItemRender();
    return { items: this.nzItems(), elements: this.itemElements() };
  });

  private readonly layout = computed(() => {
    const measured = this.measurement();
    if (!measured) {
      return undefined;
    }

    const items = this.nzItems();
    let heights = measured.heights;
    if (measured.target.items !== items) {
      // Keep the measured geometry of existing items while the new view is measured.
      const previousHeights = new Map(
        measured.target.items.map((item, index) => [itemTrackKey(item, index), measured.heights[index]])
      );
      heights = items.map((item, index) => previousHeights.get(itemTrackKey(item, index)) ?? 0);
    }
    return placeMasonryItems(items, heights, this.columnCount(), this.gutter().y);
  });

  protected readonly rootStyle = computed(() => {
    const layout = this.layout();
    return { height: layout ? `${layout.height}px` : null, ...this.semanticStyles()?.root };
  });

  protected readonly renderedItems = computed(() => {
    const positions = this.layout()?.positions;
    const widthStep = `(100% + ${this.horizontalGutter()}px) / ${this.columnCount()}`;
    const width = `calc(${widthStep} - ${this.horizontalGutter()}px)`;
    const itemStyle = this.semanticStyles()?.item;
    return this.nzItems().map((item, index) => {
      const position = positions?.[index];
      const column = position?.column ?? 0;
      const content = item.content ?? this.nzItemRender();
      return {
        trackKey: itemTrackKey(item, index),
        template: isTemplateRef<NzMasonryItemContext<T>>(content) ? content : undefined,
        text: typeof content === 'string' || typeof content === 'number' ? content : '',
        context: { $implicit: { ...item, index, column }, data: item.data, index, column },
        style: {
          ...itemStyle,
          position: position ? 'absolute' : 'relative',
          top: position ? `${position.top}px` : null,
          insetInlineStart: position ? `calc((${widthStep}) * ${column})` : null,
          width
        }
      };
    });
  });

  constructor() {
    let observer: ResizeObserver | null = null;
    let observedItems = new Set<HTMLElement>();
    let removeLoadListener: VoidFunction | undefined;
    let removeErrorListener: VoidFunction | undefined;

    afterNextRender({
      read: () => {
        this.zone.runOutsideAngular(() => {
          observer = this.observerFactory.create(() => this.scheduleMeasurement());
          observer?.observe(this.host);
          const schedule = (): void => this.scheduleMeasurement();
          removeLoadListener = this.renderer.listen(this.host, 'load', schedule, { capture: true });
          removeErrorListener = this.renderer.listen(this.host, 'error', schedule, { capture: true });
        });
      }
    });

    afterRenderEffect({
      read: () => {
        this.renderedTarget = this.measurementTarget();
        this.scheduleMeasurement();
      }
    });

    afterRenderEffect({
      read: () => {
        const nextItems = new Set(this.nzFresh() ? this.itemElements().map(element => element.nativeElement) : []);
        for (const item of observedItems) {
          if (!nextItems.has(item)) {
            observer?.unobserve(item);
          }
        }
        for (const item of nextItems) {
          if (!observedItems.has(item)) {
            observer?.observe(item, { box: 'border-box' });
          }
        }
        observedItems = nextItems;
      }
    });

    afterRenderEffect({
      read: () => {
        const layout = this.layout();
        if (layout && this.measurement()?.target === this.measurementTarget()) {
          const items = this.nzItems().map((item, index) => ({ ...item, column: layout.positions[index].column }));
          if (!masonryItemsEqual(this.previousLayout, items)) {
            this.previousLayout = items;
            untracked(() => this.nzLayoutChange.emit(items.map(item => ({ ...item }))));
          }
        }
      }
    });

    this.destroyRef.onDestroy(() => {
      observer?.disconnect();
      removeLoadListener?.();
      removeErrorListener?.();
      if (this.frame !== undefined) {
        cancelAnimationFrame(this.frame);
      }
    });
  }

  private scheduleMeasurement(): void {
    if (this.frame !== undefined) {
      return;
    }

    this.zone.runOutsideAngular(() => {
      this.frame = requestAnimationFrame(() => {
        this.frame = undefined;
        const target = this.renderedTarget;
        if (!target) {
          return;
        }
        // Read the fractional border-box height in layout pixels, before any ancestor transforms.
        const heights = target.elements.map(
          ({ nativeElement }) => parseFloat(getComputedStyle(nativeElement).height) || 0
        );
        const previous = this.measurement();
        if (target !== previous?.target || !arraysEqual(heights, previous.heights)) {
          this.measurement.set({ target, heights });
        }
      });
    });
  }
}
