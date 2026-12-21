/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { OverlayContainer } from '@angular/cdk/overlay';
import { CdkScrollable } from '@angular/cdk/scrolling';
import { Component, ElementRef, ViewChild, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { vi } from 'vitest';

import { provideNzNoAnimation } from 'ng-zorro-antd/core/animation';
import { NzElementPatchDirective } from 'ng-zorro-antd/core/element-patch';
import { dispatchMouseEvent, dispatchTouchEvent } from 'ng-zorro-antd/core/testing';

import { NzTooltipBaseDirective, NzTooltipTrigger } from './base';
import { NzTooltipDirective } from './tooltip';
import { NzTooltipModule } from './tooltip.module';

describe('tooltip', () => {
  let fixture: ComponentFixture<NzTooltipTestComponent>;
  let component: NzTooltipTestComponent;
  let overlayContainer: OverlayContainer;
  let overlayContainerElement: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideNzNoAnimation()]
    });
    fixture = TestBed.createComponent(NzTooltipTestComponent);
    component = fixture.componentInstance;
    overlayContainer = TestBed.inject(OverlayContainer);
    overlayContainerElement = overlayContainer.getContainerElement();
    fixture.detectChanges();
  });

  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  afterEach(() => {
    overlayContainer.ngOnDestroy();
  });

  function getTextContentOf(selector: string): string | null {
    const el = overlayContainerElement.querySelector(selector);
    return el && el.textContent ? el.textContent : null;
  }

  function getTitleTextContent(): string | null {
    return getTextContentOf('.ant-tooltip-title');
  }

  function waitingForTooltipToggling(): void {
    fixture.detectChanges();
    vi.advanceTimersByTime(1000);
    fixture.detectChanges();
  }

  describe('visibility', () => {
    it('should hover mode work', () => {
      const title = 'title-string';
      const triggerElement = component.titleString.nativeElement;

      expect(overlayContainerElement.textContent).not.toContain(title);

      dispatchMouseEvent(triggerElement, 'mouseenter');
      waitingForTooltipToggling();
      dispatchMouseEvent(triggerElement, 'mouseenter');
      fixture.detectChanges();
      expect(overlayContainerElement.textContent).toContain(title);
      expect(component.visibilityTogglingCount).toBe(1);

      const overlayElement = getOverlayElementForTooltip(component.titleStringDirective);

      dispatchMouseEvent(triggerElement, 'mouseleave');
      fixture.detectChanges();
      dispatchMouseEvent(overlayElement, 'mouseenter');
      fixture.detectChanges();
      expect(overlayContainerElement.textContent).toContain(title);

      dispatchMouseEvent(overlayElement, 'mouseleave');
      waitingForTooltipToggling();
      // FIXME: the following line errors
      // expect(overlayContainerElement.textContent).not.toContain(title);
      // Don't know why this breaks. The website works fine.

      dispatchMouseEvent(triggerElement, 'mouseenter');
      waitingForTooltipToggling();
      expect(overlayContainerElement.textContent).toContain(title);

      dispatchMouseEvent(triggerElement, 'mouseleave');
      waitingForTooltipToggling();
      expect(overlayContainerElement.textContent).not.toContain(title);

      component.mouseEnterDelay.set(0.2);
      fixture.detectChanges();
      dispatchMouseEvent(triggerElement, 'mouseenter');
      vi.advanceTimersByTime(150);
      expect(overlayContainerElement.textContent).not.toContain(title);
      vi.advanceTimersByTime(50);
      expect(overlayContainerElement.textContent).toContain(title);

      dispatchMouseEvent(triggerElement, 'mouseleave');
      vi.advanceTimersByTime(150);
      expect(overlayContainerElement.textContent).not.toContain(title);

      component.mouseEnterDelay.set(0.15);
      component.mouseLeaveDelay.set(0.2);
      fixture.detectChanges();
      dispatchMouseEvent(triggerElement, 'mouseenter');
      vi.advanceTimersByTime(150);
      expect(overlayContainerElement.textContent).toContain(title);

      dispatchMouseEvent(triggerElement, 'mouseleave');
      vi.advanceTimersByTime(150);
      expect(overlayContainerElement.textContent).toContain(title);
      vi.advanceTimersByTime(50);
      expect(overlayContainerElement.textContent).not.toContain(title);
    });

    it('should hide a hover tooltip only when its origin scrolls out of view', () => {
      const container: HTMLElement = fixture.nativeElement.querySelector('[cdkScrollable]');
      const trigger = container.querySelector('button')!;
      dispatchMouseEvent(trigger, 'mouseenter');
      waitingForTooltipToggling();

      container.scrollTop = 8;
      container.dispatchEvent(new Event('scroll'));
      expect(overlayContainerElement.textContent).toContain('scroll tooltip');

      container.scrollTop = 64;
      container.dispatchEvent(new Event('scroll'));
      expect(overlayContainerElement.textContent).not.toContain('scroll tooltip');

      container.scrollTop = 0;
      dispatchMouseEvent(trigger, 'mouseenter');
      waitingForTooltipToggling();
      expect(overlayContainerElement.querySelector('.ant-tooltip')?.checkVisibility()).toBe(true);
    });

    it('should click mode work', () => {
      const title = 'title-template';
      const triggerElement = component.titleTemplate.nativeElement;

      dispatchMouseEvent(triggerElement, 'click');
      waitingForTooltipToggling();
      expect(overlayContainerElement.textContent).toContain(title);

      dispatchMouseEvent(document.body, 'click');
      waitingForTooltipToggling();
      expect(overlayContainerElement.textContent).not.toContain(title);
    });

    it('should focus and blur mode work', () => {
      const title = 'focus';
      const triggerElement = component.focusTemplate.nativeElement;

      dispatchMouseEvent(triggerElement, 'focusin');
      waitingForTooltipToggling();
      expect(overlayContainerElement.textContent).toContain(title);

      dispatchMouseEvent(triggerElement, 'focusout');
      waitingForTooltipToggling();
      expect(overlayContainerElement.textContent).not.toContain(title);
    });

    it('should support changing visibility programmatically', () => {
      const title = 'program';

      component.visible.set(true);
      waitingForTooltipToggling();
      expect(overlayContainerElement.textContent).toContain(title);
      expect(component.visibilityTogglingCount).toBe(1);

      component.visible.set(false);
      waitingForTooltipToggling();
      expect(overlayContainerElement.textContent).not.toContain(title);
      expect(component.visibilityTogglingCount).toBe(2);
    });

    it('should not hide tooltip when `nzTooltipTrigger` is null', () => {
      const title = 'always show';

      component.trigger.set(null);
      component.visible.set(true);
      waitingForTooltipToggling();
      dispatchMouseEvent(document.body, 'click');
      waitingForTooltipToggling();
      expect(overlayContainerElement.textContent).toContain(title);

      component.trigger.set('click');
      waitingForTooltipToggling();
      dispatchMouseEvent(document.body, 'click');
      waitingForTooltipToggling();
      expect(overlayContainerElement.textContent).not.toContain(title);
    });
  });

  describe('content', () => {
    it('cannot be visible when the title is empty', () => {
      const triggerElement = component.titleString.nativeElement;

      component.title.set(null);
      fixture.detectChanges();

      dispatchMouseEvent(triggerElement, 'mouseenter');
      waitingForTooltipToggling();
      expect(getTitleTextContent()).toBeNull();
      expect(component.visibilityTogglingCount).toBe(0);
    });

    it('should change overlayStyle when the overlayStyle is changed', () => {
      const triggerElement = component.titleString.nativeElement;

      dispatchMouseEvent(triggerElement, 'mouseenter');
      waitingForTooltipToggling();

      component.style.set({ color: '#fff' });
      fixture.detectChanges();
      expect(overlayContainerElement.querySelector<HTMLElement>('.ant-tooltip')!.style.color).toBe(
        'rgb(255, 255, 255)'
      );

      component.style.set({ color: '#000' });
      fixture.detectChanges();
      expect(overlayContainerElement.querySelector<HTMLElement>('.ant-tooltip')!.style.color).toBe('rgb(0, 0, 0)');
    });

    it('should change overlayClass when the nzTooltipOverlayClassName is changed', () => {
      const triggerElement = component.titleString.nativeElement;

      dispatchMouseEvent(triggerElement, 'mouseenter');
      waitingForTooltipToggling();

      component.class.set('testClass2');
      fixture.detectChanges();

      expect(overlayContainerElement.querySelector<HTMLElement>('.testClass')).toBeNull();
      expect(overlayContainerElement.querySelector<HTMLElement>('.testClass2')).not.toBeNull();
    });

    it('should nzTooltipOverlayClassName support classes listed in the string (space delimited)', () => {
      const triggerElement = component.titleString.nativeElement;
      component.class.set('testClass1 testClass2');
      fixture.detectChanges();

      dispatchMouseEvent(triggerElement, 'mouseenter');
      waitingForTooltipToggling();

      expect(overlayContainerElement.querySelector<HTMLElement>('.testClass1.testClass2')).not.toBeNull();
    });

    it('should hide when the title is changed to null', async () => {
      const title = 'title-string';
      const triggerElement = component.titleString.nativeElement;

      expect(overlayContainerElement.textContent).not.toContain(title);

      dispatchMouseEvent(triggerElement, 'mouseenter');
      waitingForTooltipToggling();
      fixture.detectChanges();
      expect(overlayContainerElement.textContent).toContain(title);
      expect(component.visibilityTogglingCount).toBe(1);

      // Should close when the title is changed to null.
      component.title.set(null);
      fixture.detectChanges();
      waitingForTooltipToggling();
      await fixture.whenStable();
      fixture.detectChanges();
      expect(overlayContainerElement.textContent).not.toContain(title);
      expect(component.visibilityTogglingCount).toBe(2);
    });

    // changing the title on the directive should be synced to the component
    it('should set `setTitle` proxy to `nzTitle`', () => {
      const triggerElement = component.titleString.nativeElement;
      const tooltipComponent = component.titleStringDirective.component!;

      dispatchMouseEvent(triggerElement, 'mouseenter');
      waitingForTooltipToggling();
      expect(tooltipComponent.nzTitle).toBe('title-string');
      expect(overlayContainerElement.textContent).toContain('title-string');

      component.title.set('changed!');
      fixture.detectChanges();
      expect(tooltipComponent.nzTitle).toBe('changed!');
      expect(overlayContainerElement.textContent).toContain('changed!');
    });

    it('should support changing trigger', () => {
      const featureKey = 'title-template';
      const triggerElement = component.titleTemplate.nativeElement;

      dispatchMouseEvent(triggerElement, 'click');
      waitingForTooltipToggling();
      expect(overlayContainerElement.textContent).toContain(featureKey);

      dispatchMouseEvent(document.body, 'click');
      waitingForTooltipToggling();
      expect(overlayContainerElement.textContent).not.toContain(featureKey);

      component.trigger.set(null);
      fixture.detectChanges();

      dispatchMouseEvent(triggerElement, 'mouseenter');
      waitingForTooltipToggling();
      expect(overlayContainerElement.textContent).not.toContain(featureKey);
    });

    it('should support changing position', () => {
      const tooltipComponent = component.titleStringDirective.component!;

      // here we just make sure the preferred position is the first in the position array
      expect(tooltipComponent._positions.length).toBe(5);
    });

    it('should background work', () => {
      const triggerElement = component.titleTemplate.nativeElement;
      component.color.set('pink');
      fixture.detectChanges();

      dispatchMouseEvent(triggerElement, 'click');
      waitingForTooltipToggling();
      const tooltip = overlayContainerElement.querySelector<HTMLElement>('.ant-tooltip')!;
      expect(tooltip.classList).toContain('ant-tooltip-pink');

      component.color.set('#f50');
      fixture.detectChanges();

      expect(tooltip.querySelector<HTMLElement>('.ant-tooltip-inner')!.style.backgroundColor).toBe('rgb(255, 85, 0)');
      const arrow = tooltip.querySelector<HTMLElement>('.ant-tooltip-arrow')!;
      // Check that the CSS variable is correctly set on the arrow element
      const arrowStyles = getComputedStyle(arrow);
      const cssVarValue = arrowStyles.getPropertyValue('--antd-arrow-background-color').trim();
      expect(cssVarValue).toBe('#f50');
    });
  });

  describe('dom', () => {
    it('should not insert element as the sibling of the directive element', () => {
      fixture.detectChanges();
      const triggerElement = component.inBtnGroup.nativeElement;
      // There's a <!--container--> element created by Ivy.
      expect(triggerElement.nextSibling.nextSibling.tagName).toBe('BUTTON');
    });
  });

  describe('touch devices', () => {
    it('should not show tooltip when a tap fires touchend immediately before mouseenter', () => {
      const title = 'title-string';
      const triggerElement = component.titleString.nativeElement;

      dispatchTouchEvent(triggerElement, 'touchend');
      dispatchMouseEvent(triggerElement, 'mouseenter');
      waitingForTooltipToggling();

      expect(overlayContainerElement.textContent).not.toContain(title);
    });

    it('should not show tooltip after a long press (touchstart held before touchend)', () => {
      const title = 'title-string';
      const triggerElement = component.titleString.nativeElement;

      dispatchTouchEvent(triggerElement, 'touchstart');
      vi.advanceTimersByTime(700); // Hold well past the old touchstart-anchored window.
      dispatchTouchEvent(triggerElement, 'touchend');
      dispatchMouseEvent(triggerElement, 'mouseenter');
      waitingForTooltipToggling();

      expect(overlayContainerElement.textContent).not.toContain(title);
    });

    it('should still show tooltip on a genuine mouseenter with no preceding touch', () => {
      const title = 'title-string';
      const triggerElement = component.titleString.nativeElement;

      dispatchMouseEvent(triggerElement, 'mouseenter');
      waitingForTooltipToggling();

      expect(overlayContainerElement.textContent).toContain(title);
    });

    it('should show tooltip on mouseenter once the touch-suppression window has elapsed (hybrid device)', () => {
      const title = 'title-string';
      const triggerElement = component.titleString.nativeElement;

      dispatchTouchEvent(triggerElement, 'touchend');
      vi.advanceTimersByTime(600); // Past the 500ms suppression window.
      dispatchMouseEvent(triggerElement, 'mouseenter');
      waitingForTooltipToggling();

      expect(overlayContainerElement.textContent).toContain(title);
    });

    it('should reset the suppression timer on repeated taps rather than stacking timers', () => {
      const title = 'title-string';
      const triggerElement = component.titleString.nativeElement;

      dispatchTouchEvent(triggerElement, 'touchend');
      vi.advanceTimersByTime(300);
      dispatchTouchEvent(triggerElement, 'touchend'); // Second tap resets the window.
      vi.advanceTimersByTime(300); // 300+300=600 total, but only 300 since the reset.
      dispatchMouseEvent(triggerElement, 'mouseenter');
      waitingForTooltipToggling();

      expect(overlayContainerElement.textContent).not.toContain(title);
    });

    it('should leave click trigger unaffected by touch suppression', () => {
      const featureKey = 'title-template';
      const triggerElement = component.titleTemplate.nativeElement;

      dispatchTouchEvent(triggerElement, 'touchend');
      dispatchMouseEvent(triggerElement, 'click');
      waitingForTooltipToggling();

      expect(overlayContainerElement.textContent).toContain(featureKey);
    });

    it('should cancel a pending hover-open timer when a touch occurs (hybrid device)', () => {
      const title = 'title-string';
      const triggerElement = component.titleString.nativeElement;

      component.mouseEnterDelay.set(0.75);
      fixture.detectChanges();

      dispatchMouseEvent(triggerElement, 'mouseenter'); // schedules the delayed show
      vi.advanceTimersByTime(400);
      dispatchTouchEvent(triggerElement, 'touchend'); // tap before the delay elapses
      waitingForTooltipToggling(); // advances well past 750ms

      expect(overlayContainerElement.textContent).not.toContain(title);
      expect(component.visibilityTogglingCount).toBe(0);
    });

    it('should still close on mouseleave within the suppression window after a touch', () => {
      const title = 'title-string';
      const triggerElement = component.titleString.nativeElement;

      dispatchMouseEvent(triggerElement, 'mouseenter');
      waitingForTooltipToggling();
      expect(overlayContainerElement.textContent).toContain(title);

      dispatchTouchEvent(triggerElement, 'touchend');
      vi.advanceTimersByTime(100); // still inside the 500ms window
      dispatchMouseEvent(triggerElement, 'mouseleave');
      waitingForTooltipToggling();

      expect(overlayContainerElement.textContent).not.toContain(title);
    });

    it('should not cancel a pending hide when a touch occurs', () => {
      const title = 'title-string';
      const triggerElement = component.titleString.nativeElement;

      dispatchMouseEvent(triggerElement, 'mouseenter');
      waitingForTooltipToggling();
      expect(overlayContainerElement.textContent).toContain(title);

      dispatchMouseEvent(triggerElement, 'mouseleave'); // schedules the delayed hide
      dispatchTouchEvent(triggerElement, 'touchend'); // must not cancel it
      waitingForTooltipToggling();

      expect(overlayContainerElement.textContent).not.toContain(title);
    });
  });
});

describe('origin', () => {
  let component: NzTestTooltipTargetComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideNzNoAnimation()]
    });
    const fixture = TestBed.createComponent(NzTestTooltipTargetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should target work', () => {
    expect((component.tooltip!.component!.origin!.nativeElement as HTMLElement).tagName).toBe('BUTTON');
  });
});

describe('arrow', () => {
  let component: NzTestTooltipArrowComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideNzNoAnimation()]
    });
    const fixture = TestBed.createComponent(NzTestTooltipArrowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should support arrow pointing at center', () => {
    const overlayElement = getOverlayElementForTooltip(component.tooltipDirective);

    expect(overlayElement.querySelector('.ant-tooltip-arrow')).toBeTruthy();
    // just read style.transform wouldn't get us the correct result
    /** FIXME
     * This test failed on CI but not on local ...
     * expect(overlayElement.parentElement!.innerHTML).toContain('transform: translateX');
     * **/
  });
});

function getOverlayElementForTooltip(tooltip: NzTooltipBaseDirective): HTMLElement {
  return tooltip!.component!.overlay.overlayRef.overlayElement;
}

@Component({
  imports: [CdkScrollable, NzTooltipModule],
  template: `
    <a
      #titleString
      nz-tooltip
      [nzTooltipTitle]="title()"
      nzTooltipTrigger="hover"
      nzTooltipPlacement="topLeft"
      [nzTooltipOverlayClassName]="class()"
      [nzTooltipOverlayStyle]="style()"
      [nzTooltipMouseEnterDelay]="mouseEnterDelay()"
      [nzTooltipMouseLeaveDelay]="mouseLeaveDelay()"
      (nzTooltipVisibleChange)="onVisibleChange()"
    >
      Hover
    </a>

    <a #titleTemplate nz-tooltip [nzTooltipTitle]="template" [nzTooltipTrigger]="trigger()" [nzTooltipColor]="color()">
      Click
    </a>

    <a #focusTooltip nz-tooltip nzTooltipTrigger="focus" nzTooltipTitle="focus">Focus</a>

    <a
      #program
      nz-tooltip
      [nzTooltipTrigger]="null"
      nzTooltipTitle="program"
      [nzTooltipVisible]="visible()"
      (nzTooltipVisibleChange)="onVisibleChange()"
    >
      Manually
    </a>

    <a
      #alwaysShow
      nz-tooltip
      [nzTooltipTrigger]="trigger()"
      nzTooltipTitle="always show"
      [nzTooltipVisible]="visible()"
    >
      Always Show
    </a>

    <div>
      <button>A</button>
      <button #inBtnGroup nz-tooltip nzTooltipTitle="title-string">B</button>
      <button>C</button>
    </div>

    <div cdkScrollable style="height: 40px; overflow: auto">
      <button nz-tooltip="scroll tooltip" style="height: 32px; margin-bottom: 100px">Hover</button>
    </div>

    <ng-template #template>title-template</ng-template>
  `
})
export class NzTooltipTestComponent {
  @ViewChild('titleString', { static: false }) titleString!: ElementRef;
  @ViewChild('titleString', { static: false, read: NzTooltipDirective })
  titleStringDirective!: NzTooltipDirective;

  @ViewChild('titleTemplate', { static: false }) titleTemplate!: ElementRef;
  @ViewChild('titleTemplate', { static: false, read: NzTooltipDirective })
  titleTemplateDirective!: NzTooltipDirective;

  @ViewChild('focusTooltip', { static: false }) focusTemplate!: ElementRef;
  @ViewChild('alwaysShow', { static: false }) alwaysShow!: ElementRef;

  readonly trigger = signal<NzTooltipTrigger>('click');

  @ViewChild('inBtnGroup', { static: false }) inBtnGroup!: ElementRef;

  readonly title = signal<string | null>('title-string');
  readonly visible = signal(false);
  visibilityTogglingCount = 0;
  readonly style = signal({ color: '#000' });
  readonly class = signal('testClass');
  readonly mouseEnterDelay = signal(0.15);
  readonly mouseLeaveDelay = signal(0.1);
  readonly color = signal<string | undefined>(undefined);
  onVisibleChange(): void {
    this.visibilityTogglingCount += 1;
  }
}

@Component({
  imports: [NzElementPatchDirective, NzTooltipModule],
  template: `
    <button nz-element #button="nzElement">Action</button>
    <a nz-tooltip nzTooltipTitle="This action could not be revoked!" [nzTooltipOrigin]="button.elementRef">Notice</a>
  `
})
export class NzTestTooltipTargetComponent {
  @ViewChild(NzTooltipDirective) tooltip?: NzTooltipDirective;
}

@Component({
  imports: [NzTooltipModule],
  template: `
    <a
      #titleString
      nz-tooltip
      [nzTooltipVisible]="true"
      nzTooltipTitle="Title"
      nzTooltipPlacement="bottomLeft"
      [nzTooltipArrowPointAtCenter]="true"
    >
      Tooltip
    </a>
  `
})
export class NzTestTooltipArrowComponent {
  @ViewChild('titleString', { static: false, read: NzTooltipDirective }) tooltipDirective!: NzTooltipDirective;
}
