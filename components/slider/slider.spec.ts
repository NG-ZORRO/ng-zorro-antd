/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { DOWN_ARROW, LEFT_ARROW, RIGHT_ARROW, UP_ARROW } from '@angular/cdk/keycodes';
import { OverlayContainer } from '@angular/cdk/overlay';
import { Component, DebugElement, signal } from '@angular/core';
import { ComponentFixture, inject, TestBed } from '@angular/core/testing';
import { AbstractControl, FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { form, FormField } from '@angular/forms/signals';
import { By } from '@angular/platform-browser';

import { vi } from 'vitest';

import { provideNzNoAnimation } from 'ng-zorro-antd/core/animation';
import {
  dispatchFakeEvent,
  dispatchKeyboardEvent,
  dispatchMouseEvent,
  testDirectionality
} from 'ng-zorro-antd/core/testing';
import { NzSafeAny } from 'ng-zorro-antd/core/types';
import { provideNzIconsTesting } from 'ng-zorro-antd/icon/testing';

import { NzSliderComponent } from './slider.component';
import { NzSliderModule } from './slider.module';
import { NzSliderShowTooltip } from './typings';

describe('slider', () => {
  let sliderDebugElement: DebugElement;
  let sliderNativeElement: HTMLElement;
  let sliderInstance: NzSliderComponent;
  let overlayContainerElement: HTMLElement;

  function getReferenceFromFixture(fixture: ComponentFixture<NzSafeAny>): void {
    sliderDebugElement = fixture.debugElement.query(By.directive(NzSliderComponent));
    sliderInstance = sliderDebugElement.componentInstance;
    sliderNativeElement = sliderInstance.slider.nativeElement;
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideNzIconsTesting(), provideNzNoAnimation()]
    });
  });

  describe('basic', () => {
    let fixture: ComponentFixture<NzTestSliderComponent>;
    let trackFillElement: HTMLElement;

    beforeEach(() => {
      fixture = TestBed.createComponent(NzTestSliderComponent);
      fixture.detectChanges();

      getReferenceFromFixture(fixture);
      trackFillElement = sliderNativeElement.querySelector('.ant-slider-track') as HTMLElement;
    });

    it('should set the default values', () => {
      expect(sliderInstance.value).toBe(0);
      expect(sliderInstance.nzMin).toBe(0);
      expect(sliderInstance.nzMax).toBe(100);
    });

    it('should update the value on a click', () => {
      expect(sliderInstance.value).toBe(0);

      dispatchClickEventSequence(sliderNativeElement, 0.19);

      expect(sliderInstance.value).toBe(19);
    });

    it('should update the value on a slide', () => {
      expect(sliderInstance.value).toBe(0);

      dispatchSlideEventSequence(sliderNativeElement, 0, 0.89);

      expect(sliderInstance.value).toBe(89);
    });

    it('should set the value as min when sliding before the track', () => {
      expect(sliderInstance.value).toBe(0);

      dispatchSlideEventSequence(sliderNativeElement, 0, -1.33);

      expect(sliderInstance.value).toBe(0);
    });

    it('should set the value as max when sliding past the track', () => {
      expect(sliderInstance.value).toBe(0);

      dispatchSlideEventSequence(sliderNativeElement, 0, 1.75);

      expect(sliderInstance.value).toBe(100);
    });

    it('should update the track fill on click', () => {
      expect(trackFillElement.style.width).toBe('0%');

      dispatchClickEventSequence(sliderNativeElement, 0.39);
      fixture.detectChanges();

      expect(trackFillElement.style.width).toBe('39%');
    });

    it('should update the track fill on slide', () => {
      expect(trackFillElement.style.width).toBe('0%');

      dispatchSlideEventSequence(sliderNativeElement, 0, 0.86);
      fixture.detectChanges();

      expect(trackFillElement.style.width).toBe('86%');
    });

    it('should commit the current maximum if it decreases during a drag', () => {
      const onChangeSpy = vi.fn();
      sliderInstance.nzOnAfterChange.subscribe(onChangeSpy);

      dispatchSlideEventSequence(sliderNativeElement, 0, 0.8, true);
      expect(sliderInstance.value).toBe(80);

      fixture.componentInstance.max.set(60);
      fixture.detectChanges();
      dispatchSlideEndEvent(sliderNativeElement, 0.8);

      expect(sliderInstance.value).toBe(60);
      expect(onChangeSpy).toHaveBeenCalledExactlyOnceWith(60);
    });

    it('should not change value without emitting a change event', () => {
      const onChangeSpy = vi.fn();

      sliderInstance.nzOnAfterChange.subscribe(onChangeSpy);
      sliderInstance.value = 50;
      fixture.detectChanges();

      dispatchSlideStartEvent(sliderNativeElement, 0);
      fixture.detectChanges();

      dispatchSlideEvent(sliderNativeElement, 10);
      fixture.detectChanges();

      dispatchSlideEndEvent(sliderNativeElement, 10);
      fixture.detectChanges();

      expect(onChangeSpy).toHaveBeenCalledTimes(1);
    });
  });

  describe('disabled', () => {
    let fixture: ComponentFixture<NzTestSliderComponent>;

    beforeEach(() => {
      fixture = TestBed.createComponent(NzTestSliderComponent);
      fixture.componentInstance.disabled.set(true);
      fixture.detectChanges();

      getReferenceFromFixture(fixture);
    });

    it('should not change the value on click when disabled', () => {
      expect(sliderInstance.value).toBe(0);

      dispatchClickEventSequence(sliderNativeElement, 0.63);

      expect(sliderInstance.value).toBe(0);
    });

    it('should not change the value on slide when disabled', () => {
      expect(sliderInstance.value).toBe(0);

      dispatchSlideEventSequence(sliderNativeElement, 0, 0.5);

      expect(sliderInstance.value).toBe(0);
    });

    it('should not emit change when disabled', () => {
      const onChangeSpy = vi.fn();
      sliderInstance.nzOnAfterChange.subscribe(onChangeSpy);

      dispatchSlideEventSequence(sliderNativeElement, 0, 0.5);

      expect(onChangeSpy).toHaveBeenCalledTimes(0);
    });

    it('should add the ant-slider-disabled class when disabled', () => {
      expect(sliderNativeElement.classList).toContain('ant-slider-disabled');
    });
  });

  describe('show tooltip', () => {
    let fixture: ComponentFixture<SliderShowTooltipComponent>;
    let testComponent: SliderShowTooltipComponent;

    beforeEach(() => {
      fixture = TestBed.createComponent(SliderShowTooltipComponent);
      fixture.detectChanges();

      testComponent = fixture.componentInstance;
      sliderDebugElement = fixture.debugElement.query(By.directive(NzSliderComponent));
      sliderInstance = sliderDebugElement.injector.get<NzSliderComponent>(NzSliderComponent);
      sliderNativeElement = sliderInstance.slider.nativeElement;
    });

    beforeEach(inject([OverlayContainer], (oc: OverlayContainer) => {
      overlayContainerElement = oc.getContainerElement();
    }));

    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());

    it('should always display tooltips if set to `always`', async () => {
      testComponent.show.set('always');
      fixture.detectChanges();
      vi.advanceTimersByTime(400);
      await fixture.whenStable();
      fixture.detectChanges();
      expect(overlayContainerElement.textContent).toContain('0');

      dispatchClickEventSequence(sliderNativeElement, 0.13);
      fixture.detectChanges();
      await fixture.whenStable();
      expect(overlayContainerElement.textContent).toContain('13');

      // Always show tooltip even when the handle is not hovered.
      fixture.detectChanges();
      await fixture.whenStable();
      expect(overlayContainerElement.textContent).toContain('13');
    });

    it('should never display tooltips if set to `never`', () => {
      const handlerHost = sliderNativeElement.querySelector('nz-slider-handle')!;

      testComponent.show.set('never');
      vi.advanceTimersByTime(400);
      fixture.detectChanges();
      expect(overlayContainerElement.textContent).not.toContain('0');

      dispatchClickEventSequence(sliderNativeElement, 0.13);
      fixture.detectChanges();

      // Do not show tooltip even when the handle is hovered.
      dispatchMouseEvent(handlerHost, 'mouseenter');
      fixture.detectChanges();
      expect(overlayContainerElement.textContent).not.toContain('13');
    });
  });

  describe('show template tooltip', () => {
    let fixture: ComponentFixture<SliderShowTemplateTooltipComponent>;
    let testComponent: SliderShowTemplateTooltipComponent;

    beforeEach(() => {
      fixture = TestBed.createComponent(SliderShowTemplateTooltipComponent);
      fixture.detectChanges();

      testComponent = fixture.componentInstance;
      sliderDebugElement = fixture.debugElement.query(By.directive(NzSliderComponent));
      sliderInstance = sliderDebugElement.injector.get<NzSliderComponent>(NzSliderComponent);
      sliderNativeElement = sliderInstance.slider.nativeElement;
    });

    beforeEach(inject([OverlayContainer], (oc: OverlayContainer) => {
      overlayContainerElement = oc.getContainerElement();
    }));

    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());

    it('should preview template tooltip', async () => {
      testComponent.show.set('always');
      fixture.detectChanges();
      vi.advanceTimersByTime(400);
      await fixture.whenStable();
      fixture.detectChanges();
      expect(overlayContainerElement.textContent).toContain('Slider value: 0');

      dispatchClickEventSequence(sliderNativeElement, 0.13);
      fixture.detectChanges();
      await fixture.whenStable();
      expect(overlayContainerElement.textContent).toContain('Slider value: 13');

      // Always show tooltip even when the handle is not hovered.
      fixture.detectChanges();
      await fixture.whenStable();
      expect(overlayContainerElement.textContent).toContain('Slider value: 13');
    });
  });

  describe('setting value', () => {
    let fixture: ComponentFixture<SliderWithValueComponent>;

    beforeEach(() => {
      fixture = TestBed.createComponent(SliderWithValueComponent);
      fixture.detectChanges();

      sliderDebugElement = fixture.debugElement.query(By.directive(NzSliderComponent));
      sliderInstance = sliderDebugElement.injector.get<NzSliderComponent>(NzSliderComponent);
      sliderNativeElement = sliderInstance.slider.nativeElement;
    });

    it('should set the default value from the attribute', async () => {
      await fixture.whenStable();
      expect(sliderInstance.value).toBe(26);
    });

    it('should set the correct value on click', () => {
      dispatchClickEventSequence(sliderNativeElement, 0.92);
      fixture.detectChanges();

      // On a slider with default max and min the value should be approximately equal to the
      // percentage clicked. This should be the case regardless of what the original set value was.
      expect(sliderInstance.value).toBe(92);
    });

    it('should set the correct value on slide', () => {
      dispatchSlideEventSequence(sliderNativeElement, 0, 0.32);
      fixture.detectChanges();

      expect(sliderInstance.value).toBe(32);
    });
  });

  describe('marks', () => {
    let fixture: ComponentFixture<SliderWithMarksComponent>;
    let markListElement: HTMLElement;

    beforeEach(() => {
      fixture = TestBed.createComponent(SliderWithMarksComponent);
      fixture.detectChanges();

      getReferenceFromFixture(fixture);
      markListElement = sliderNativeElement.querySelector('.ant-slider-mark') as HTMLElement;
    });

    it('should have start mark at the start', () => {
      const value0Mark = markListElement.children[0] as HTMLElement;

      expect(value0Mark.style.left).toEqual('0%');
    });

    it('should have end mark at the end', () => {
      const value100Mark = markListElement.children[1] as HTMLElement;

      expect(value100Mark.style.left).toEqual('100%');
    });

    it('should set the value of the mark when clicking beside the center of its label', () => {
      const onAfterChange = vi.fn();
      sliderInstance.nzOnAfterChange.subscribe(onAfterChange);

      dispatchMarkClick(markListElement.children[1], 0.97);

      expect(sliderInstance.value).toBe(100);
      expect(onAfterChange).toHaveBeenCalledExactlyOnceWith(100);
      expect(document.activeElement).toBe(sliderNativeElement.querySelector('.ant-slider-handle'));
    });

    it('should move the closest handle when clicking a mark of a range slider', () => {
      fixture.componentInstance.range.set(true);
      fixture.detectChanges();
      sliderInstance.writeValue([20, 60]);

      dispatchMarkClick(markListElement.children[0], 0.03);

      expect(sliderInstance.value).toEqual([0, 60]);
    });

    it('should not change the value when clicking a mark of a disabled slider', () => {
      fixture.componentInstance.disabled.set(true);
      fixture.detectChanges();

      dispatchMarkClick(markListElement.children[1], 0.97);

      expect(sliderInstance.value).toBe(0);
    });

    it('should leave a touch on a mark alone, so that the tap ends in a click', () => {
      const target = markListElement.children[1];
      const touches = [new Touch({ identifier: 0, target })];
      const event = new TouchEvent('touchstart', { bubbles: true, cancelable: true, touches });

      target.dispatchEvent(event);

      expect(event.defaultPrevented).toBe(false);
    });

    it('should keep the value within the bounds when clicking a mark after `nzMax` changed', () => {
      fixture.componentInstance.max.set(50);
      fixture.detectChanges();

      dispatchMarkClick(markListElement.children[1], 0.97);

      expect(sliderInstance.value).toBe(50);
    });

    function dispatchMarkClick(mark: Element, percentage: number): void {
      const { left, top, width } = sliderNativeElement.getBoundingClientRect();
      const x = left + width * percentage;

      dispatchMouseEvent(mark, 'mousedown', x, top);
      dispatchMouseEvent(mark, 'mouseup', x, top);
      dispatchMouseEvent(mark, 'click', x, top);
    }
  });

  describe('step', () => {
    let fixture: ComponentFixture<SliderWithStepComponent>;
    let trackFillElement: HTMLElement;

    beforeEach(() => {
      fixture = TestBed.createComponent(SliderWithStepComponent);
      fixture.detectChanges();

      sliderDebugElement = fixture.debugElement.query(By.directive(NzSliderComponent));
      sliderInstance = sliderDebugElement.injector.get<NzSliderComponent>(NzSliderComponent);
      sliderNativeElement = sliderInstance.slider.nativeElement;
      trackFillElement = sliderNativeElement.querySelector('.ant-slider-track') as HTMLElement;
    });

    it('should set the correct step value on click', () => {
      expect(sliderInstance.value).toBe(0);

      dispatchClickEventSequence(sliderNativeElement, 0.13);
      fixture.detectChanges();

      expect(sliderInstance.value).toBe(25);
    });

    it('should snap the fill to a step on click', () => {
      dispatchClickEventSequence(sliderNativeElement, 0.66);
      fixture.detectChanges();

      // The closest step is at 75% of the slider.
      expect(trackFillElement.style.width).toBe('75%');
    });

    it('should set the correct step value on slide', () => {
      dispatchSlideEventSequence(sliderNativeElement, 0, 0.07);
      fixture.detectChanges();

      expect(sliderInstance.value).toBe(0);
    });

    it('should snap the thumb and fill to a step on slide', () => {
      dispatchSlideEventSequence(sliderNativeElement, 0, 0.88);
      fixture.detectChanges();

      // The closest snap is at the end of the slider.
      expect(trackFillElement.style.width).toBe('100%');
    });

    // TODO: Pass this testing by increase precision
    it.skip('should round the value inside the label based on the provided step', () => {
      const testStep = (step: number, expected: string): void => {
        fixture.componentInstance.step.set(step);
        fixture.detectChanges();
        dispatchSlideEventSequence(sliderNativeElement, 0, 0.333333);

        expect(sliderInstance.value!.toString()).toBe(expected);
      };

      testStep(1, '33');
      testStep(0.1, '33.3'); // TODO: not passing currently
      testStep(0.01, '33.33'); // TODO: not passing currently
      testStep(0.001, '33.333'); // TODO: not passing currently
    });

    it('should not add decimals to the value if it is a whole number', () => {
      fixture.componentInstance.step.set(0.1);
      fixture.detectChanges();

      dispatchSlideEventSequence(sliderNativeElement, 0, 1);

      expect(sliderInstance.value).toBe(100);
    });
  });

  describe('step with a min that is not a multiple of the step', () => {
    let fixture: ComponentFixture<SliderWithMinAndStepComponent>;
    let testComponent: SliderWithMinAndStepComponent;

    beforeEach(async () => {
      fixture = TestBed.createComponent(SliderWithMinAndStepComponent);
      testComponent = fixture.componentInstance;
      fixture.detectChanges();
      await fixture.whenStable();

      getReferenceFromFixture(fixture);
    });

    it('should count the steps from min on click', () => {
      // The steps are 0.5, 1.5, ..., 10.5 and 13% of the track is 1.8
      dispatchClickEventSequence(sliderNativeElement, 0.13);
      fixture.detectChanges();

      expect(sliderInstance.value).toBe(1.5);

      dispatchClickEventSequence(sliderNativeElement, 1);
      fixture.detectChanges();

      expect(sliderInstance.value).toBe(10.5);
    });

    it('should not leave floating point noise in the value on keydown', async () => {
      testComponent.min.set(0);
      testComponent.max.set(1);
      testComponent.step.set(0.1);
      testComponent.value.set(0.2);
      fixture.detectChanges();
      await fixture.whenStable();

      dispatchKeyboardEvent(sliderNativeElement, 'keydown', RIGHT_ARROW);
      fixture.detectChanges();

      expect(sliderInstance.value).toBe(0.3);
    });

    it('should keep a step written in exponent form on keydown', async () => {
      testComponent.min.set(0);
      testComponent.max.set(1);
      testComponent.step.set(1e-7);
      testComponent.value.set(0);
      fixture.detectChanges();
      await fixture.whenStable();

      dispatchKeyboardEvent(sliderNativeElement, 'keydown', RIGHT_ARROW);
      fixture.detectChanges();

      expect(sliderInstance.value).toBe(1e-7);

      dispatchKeyboardEvent(sliderNativeElement, 'keydown', RIGHT_ARROW);
      fixture.detectChanges();

      expect(sliderInstance.value).toBe(2e-7);
    });

    it('should stop at the last step below a max that is not on the step grid', async () => {
      testComponent.min.set(0);
      testComponent.max.set(10.6);
      testComponent.step.set(1);
      testComponent.value.set(0);
      fixture.detectChanges();
      await fixture.whenStable();

      // 10.6 is 10.6 steps from min, which rounds to 11, past max
      dispatchClickEventSequence(sliderNativeElement, 1);
      fixture.detectChanges();

      expect(sliderInstance.value).toBe(10);
    });

    it('should keep a step smaller than 1e-100 on keydown', async () => {
      testComponent.min.set(0);
      testComponent.max.set(1e-99);
      testComponent.step.set(1e-101);
      testComponent.value.set(0);
      fixture.detectChanges();
      await fixture.whenStable();

      dispatchKeyboardEvent(sliderNativeElement, 'keydown', RIGHT_ARROW);
      fixture.detectChanges();

      expect(sliderInstance.value).toBe(1e-101);
    });
  });

  describe('min and max', () => {
    let fixture: ComponentFixture<SliderWithMinAndMaxComponent>;
    let trackFillElement: HTMLElement;

    beforeEach(() => {
      fixture = TestBed.createComponent(SliderWithMinAndMaxComponent);
      fixture.detectChanges();

      getReferenceFromFixture(fixture);
      trackFillElement = sliderNativeElement.querySelector('.ant-slider-track') as HTMLElement;
    });

    it('should set the default values from the attributes', () => {
      expect(sliderInstance.value).toBe(4);
      expect(sliderInstance.nzMin).toBe(4);
      expect(sliderInstance.nzMax).toBe(6);
    });

    it('should set the correct value on click', () => {
      dispatchClickEventSequence(sliderNativeElement, 0.09);
      fixture.detectChanges();

      // Computed by multiplying the difference between the min and the max by the percentage from
      // the click and adding that to the minimum.
      const value = Math.round((6 - 4) * 0.09 + 4);
      expect(sliderInstance.value).toBe(value);
    });

    it('should set the correct value on slide', () => {
      dispatchSlideEventSequence(sliderNativeElement, 0, 0.62);
      fixture.detectChanges();

      // Computed by multiplying the difference between the min and the max by the percentage from
      // the click and adding that to the minimum.
      const value = Math.round((6 - 4) * 0.62 + 4);
      expect(sliderInstance.value).toBe(value);
    });

    it('should snap the fill to the nearest value on click', () => {
      dispatchClickEventSequence(sliderNativeElement, 0.68);
      fixture.detectChanges();

      // The closest snap is halfway on the slider.
      expect(trackFillElement.style.width).toBe('50%');
    });

    it('should snap the fill to the nearest value on slide', () => {
      dispatchSlideEventSequence(sliderNativeElement, 0, 0.74);
      fixture.detectChanges();

      // The closest snap is at the halfway point on the slider.
      expect(trackFillElement.style.width).toBe('50%');
    });
  });

  describe('min and max and a value smaller than min', () => {
    let fixture: ComponentFixture<SliderWithValueSmallerThanMinComponent>;
    let trackFillElement: HTMLElement;

    beforeEach(() => {
      fixture = TestBed.createComponent(SliderWithValueSmallerThanMinComponent);
      fixture.detectChanges();

      getReferenceFromFixture(fixture);
      trackFillElement = sliderNativeElement.querySelector('.ant-slider-track') as HTMLElement;
    });

    it('should set the value equal to the min value', () => {
      expect(sliderInstance.value).toBe(4);
      expect(sliderInstance.nzMin).toBe(4);
      expect(sliderInstance.nzMax).toBe(6);
    });

    it('should set the fill to the min value', () => {
      expect(trackFillElement.style.width).toBe('0%');
    });
  });

  describe('min and max and a value greater than max', () => {
    let fixture: ComponentFixture<SliderWithValueGreaterThanMaxComponent>;
    let trackFillElement: HTMLElement;

    beforeEach(() => {
      fixture = TestBed.createComponent(SliderWithValueGreaterThanMaxComponent);
      fixture.detectChanges();

      getReferenceFromFixture(fixture);
      trackFillElement = sliderNativeElement.querySelector('.ant-slider-track') as HTMLElement;
    });

    it('should set the value equal to the max value', async () => {
      await fixture.whenStable();
      expect(sliderInstance.value).toBe(6);
      expect(sliderInstance.nzMin).toBe(4);
      expect(sliderInstance.nzMax).toBe(6);
    });

    it('should set the fill to the max value', async () => {
      await fixture.whenStable();
      fixture.detectChanges();
      expect(trackFillElement.style.width).toBe('100%');
    });
  });

  describe('min and max and value is zero', () => {
    let fixture: ComponentFixture<SliderWithValueZeroComponent>;
    let trackFillElement: HTMLElement;

    beforeEach(() => {
      fixture = TestBed.createComponent(SliderWithValueZeroComponent);
      fixture.detectChanges();

      getReferenceFromFixture(fixture);
      trackFillElement = sliderNativeElement.querySelector('.ant-slider-track') as HTMLElement;
    });

    it('should set the value equal to the middle value', async () => {
      await fixture.whenStable();
      expect(sliderInstance.value).toBe(0);
      expect(sliderInstance.nzMin).toBe(-5);
      expect(sliderInstance.nzMax).toBe(5);
    });

    it('should set the fill to the middle value', async () => {
      await fixture.whenStable();
      fixture.detectChanges();
      expect(trackFillElement.style.width).toBe('50%');
    });
  });

  describe('vertical', () => {
    let fixture: ComponentFixture<VerticalSliderComponent>;
    let trackFillElement: HTMLElement;

    beforeEach(() => {
      fixture = TestBed.createComponent(VerticalSliderComponent);
      fixture.detectChanges();

      sliderDebugElement = fixture.debugElement.query(By.directive(NzSliderComponent));
      sliderInstance = sliderDebugElement.injector.get<NzSliderComponent>(NzSliderComponent);
      sliderNativeElement = sliderInstance.slider.nativeElement;
      trackFillElement = sliderNativeElement.querySelector('.ant-slider-track') as HTMLElement;
    });

    it('updates value on click', () => {
      dispatchClickEventSequence(sliderNativeElement, 0.3);
      fixture.detectChanges();

      // It behaves differently in CI and local environment (Windows 10, chrome).
      expect(sliderInstance.value).toBeCloseTo(71, -1);
    });

    it('should update the track fill on click', () => {
      expect(trackFillElement.style.height).toBe('0%');

      dispatchClickEventSequence(sliderNativeElement, 0.39);
      fixture.detectChanges();

      expect(parseInt(trackFillElement.style.height!, 10)).toBeCloseTo(62, -1);
    });

    it('should have ant-slider-vertical class', () => {
      expect(sliderNativeElement.classList).toContain('ant-slider-vertical');
    });
  });

  describe('reverse', () => {
    let fixture: ComponentFixture<ReverseSliderComponent>;
    let sliderDebugElements: DebugElement[];

    beforeEach(() => {
      fixture = TestBed.createComponent(ReverseSliderComponent);
      fixture.detectChanges();

      sliderDebugElements = fixture.debugElement.queryAll(By.directive(NzSliderComponent));
    });

    it('should reverse work', () => {
      const trackElement = (sliderDebugElements[0].nativeElement as HTMLElement).querySelector(
        '.ant-slider-track'
      ) as HTMLElement;
      expect(trackElement.style.right).toBe('0%');

      const rangeTrackElement = (sliderDebugElements[1].nativeElement as HTMLElement).querySelector(
        '.ant-slider-track'
      ) as HTMLElement;
      expect(trackElement.style.right).toBe('0%');
      expect(rangeTrackElement.style.width).toBe('100%');

      const verticalTrackElement = (sliderDebugElements[2].nativeElement as HTMLElement).querySelector(
        '.ant-slider-track'
      ) as HTMLElement;
      expect(verticalTrackElement.style.top).toBe('0%');
    });

    it('should respond to keyboard event reversely', () => {
      getReferenceFromFixture(fixture);

      dispatchKeyboardEvent(sliderNativeElement, 'keydown', LEFT_ARROW);
      dispatchKeyboardEvent(sliderNativeElement, 'keydown', RIGHT_ARROW);
      dispatchKeyboardEvent(sliderNativeElement, 'keydown', DOWN_ARROW);
      dispatchKeyboardEvent(sliderNativeElement, 'keydown', UP_ARROW);
      dispatchKeyboardEvent(sliderNativeElement, 'keydown', LEFT_ARROW);

      fixture.detectChanges();

      const trackElement = (sliderDebugElements[0].nativeElement as HTMLElement).querySelector(
        '.ant-slider-track'
      ) as HTMLElement;
      expect(trackElement.style.width).toBe('1%');
    });

    it('should reverse marks', () => {
      const markList = (sliderDebugElements[0].nativeElement as HTMLElement).querySelector(
        '.ant-slider-mark'
      ) as HTMLElement;
      const value0Mark = markList.children[0] as HTMLElement;
      const value100Mark = markList.children[1] as HTMLElement;

      expect(value0Mark.style.left).toEqual('100%');
      expect(value100Mark.style.left).toEqual('0%');
    });

    it('should reverse steps', () => {
      const stepList = (sliderDebugElements[0].nativeElement as HTMLElement).querySelector(
        '.ant-slider-step'
      ) as HTMLElement;
      const value0Step = stepList.children[0] as HTMLElement;
      const value100Step = stepList.children[1] as HTMLElement;

      expect(value0Step.style.left).toEqual('100%');
      expect(value100Step.style.left).toEqual('0%');
    });
  });

  describe('reverse and min and max', () => {
    let fixture: ComponentFixture<ReverseSliderWithMinAndMaxComponent>;

    beforeEach(() => {
      fixture = TestBed.createComponent(ReverseSliderWithMinAndMaxComponent);
      fixture.detectChanges();

      getReferenceFromFixture(fixture);
    });

    it('should set the correct maximum value', () => {
      dispatchClickEventSequence(sliderNativeElement, 0);
      fixture.detectChanges();

      expect(sliderInstance.value).toEqual(6);
    });

    it('should set the correct minimum value', () => {
      dispatchClickEventSequence(sliderNativeElement, 1);
      fixture.detectChanges();

      expect(sliderInstance.value).toEqual(4);
    });
  });

  describe('mixed usage', () => {
    let fixture: ComponentFixture<MixedSliderComponent>;
    let trackFillElement: HTMLElement;
    let testComponent: MixedSliderComponent;

    beforeEach(() => {
      fixture = TestBed.createComponent(MixedSliderComponent);
      fixture.detectChanges();

      testComponent = fixture.componentInstance;
      getReferenceFromFixture(fixture);
      trackFillElement = sliderNativeElement.querySelector('.ant-slider-track') as HTMLElement;
    });

    beforeEach(inject([OverlayContainer], (oc: OverlayContainer) => {
      overlayContainerElement = oc.getContainerElement();
    }));

    it('update the correct range value and show correct steps format', () => {
      expect(sliderNativeElement.textContent).toContain('(22%)');
      expect(sliderNativeElement.textContent).toContain('(36%)');

      testComponent.range.set(true);
      fixture.detectChanges();

      dispatchClickEventSequence(sliderNativeElement, 0.1);

      // Dispatching the second click in the same stack breaks the event handler state.
      // dispatchClickEventSequence(sliderNativeElement, 0.8);
      fixture.detectChanges();

      expect(sliderInstance.value).toEqual([10, 100]);
    });

    it("should/shouldn't be included", () => {
      dispatchClickEventSequence(sliderNativeElement, 0.33);
      fixture.detectChanges();
      expect(trackFillElement.style.left).toBe('0%');
      expect(trackFillElement.style.width).toBe('33%');
      expect(trackFillElement.style.visibility).toBe('visible');

      testComponent.included.set(false);
      fixture.detectChanges();
      expect(trackFillElement.style.visibility).toBe('hidden');
    });

    it('should stop at one mark other than step, and show correct tooltip', () => {
      testComponent.step.set(10);
      fixture.detectChanges();

      dispatchSlideEventSequence(sliderNativeElement, 0.15, 0.34, true);
      fixture.detectChanges();
      expect(sliderInstance.value).toBe(36);
      expect(overlayContainerElement.textContent).toContain('VALUE-36');
    });

    it('should stop at new steps when step=null or dots=true', () => {
      testComponent.marks.set({ 15: { style: { color: 'red' }, label: '15' }, 33: '33' } as any); // eslint-disable-line @typescript-eslint/no-explicit-any
      testComponent.step.set(null);
      fixture.detectChanges();

      dispatchSlideEventSequence(sliderNativeElement, 0, 0.09);
      fixture.detectChanges();
      expect(sliderInstance.value).toBe(15);

      testComponent.step.set(1);
      testComponent.dots.set(true);
      fixture.detectChanges();

      dispatchSlideEventSequence(sliderNativeElement, 0, 0.66);
      fixture.detectChanges();
      expect(sliderInstance.value).toBe(33);
    });

    it('should show/hide tooltip when enter/leave a handler', () => {
      vi.useFakeTimers();
      const handlerHost = sliderNativeElement.querySelector('nz-slider-handle')!;

      dispatchClickEventSequence(sliderNativeElement, 0.13);
      fixture.detectChanges();

      dispatchMouseEvent(handlerHost, 'mouseenter');
      fixture.detectChanges();
      expect(overlayContainerElement.textContent).toContain('VALUE-13');

      dispatchMouseEvent(handlerHost, 'mouseleave');
      vi.advanceTimersByTime(400);
      expect(overlayContainerElement.textContent).not.toContain('VALUE-13');
      vi.useRealTimers();
    });

    // fix #5699, Slider should work with decimals as well
    it('should work with decimals', () => {
      testComponent.marks.set({
        0.5: '0.5',
        0.8: '0.8',
        1: '1',
        1.2: '1.2',
        1.5: '1.5',
        2: '2'
      });
      testComponent.min.set(0.5);
      testComponent.max.set(2);
      testComponent.step.set(null);
      fixture.detectChanges();

      dispatchClickEventSequence(sliderNativeElement, 0.13);
      fixture.detectChanges();
      expect(sliderInstance.value).toBe(0.8);

      dispatchClickEventSequence(sliderNativeElement, 0.6);
      fixture.detectChanges();
      expect(sliderInstance.value).toBe(1.5);
    });
  });

  describe('slider as a custom form control', () => {
    let fixture: ComponentFixture<SliderWithFormControlComponent>;
    let testComponent: SliderWithFormControlComponent;
    let sliderControl: AbstractControl;

    beforeEach(() => {
      fixture = TestBed.createComponent(SliderWithFormControlComponent);
      fixture.detectChanges();

      testComponent = fixture.componentInstance;
      sliderControl = testComponent.formControl;
      getReferenceFromFixture(fixture);
    });

    it('should have correct initial value', () => {
      fixture.detectChanges();
      const firstElementChildSlider = sliderDebugElement.nativeElement.firstElementChild;
      expect(sliderInstance.value).toBe(42);
      expect(firstElementChildSlider!.classList).not.toContain('ant-slider-disabled');
    });

    it('should not update the control when the value is updated', () => {
      expect(sliderControl.value).toBe(42);

      sliderInstance.value = 11;
      fixture.detectChanges();
      expect(sliderControl.value).toBe(42);
    });

    it('should update the control', () => {
      expect(sliderControl.value).toBe(42);

      dispatchClickEventSequence(sliderNativeElement, 0.76);
      fixture.detectChanges();
      expect(sliderControl.value).toBe(76);

      dispatchSlideEventSequence(sliderNativeElement, 0.42, 0.19);
      fixture.detectChanges();
      expect(sliderControl.value).toBe(19);

      sliderControl.setValue(7);
      fixture.detectChanges();
      expect(sliderControl.value).toBe(7);
      expect(sliderInstance.value).toBe(7);
    });
    it('should be disable initially even if nzDisable is set to false', () => {
      testComponent.disable();
      fixture.detectChanges();
      const sliderElement = sliderDebugElement.nativeElement;

      expect(sliderElement!.classList).toContain('ant-slider-disabled');
      expect(sliderInstance.nzDisabled).toBe(true);
    });
    it('should disable work', () => {
      testComponent.disabled.set(true);
      fixture.detectChanges();
      const sliderElement = sliderDebugElement.nativeElement;

      expect(sliderElement!.classList).toContain('ant-slider-disabled');
      expect(sliderInstance.nzDisabled).toBe(true);
      expect(sliderControl.value).toBe(42);
      dispatchClickEventSequence(sliderNativeElement, 0.76);
      fixture.detectChanges();
      expect(sliderControl.value).toBe(42);

      testComponent.enable();
      fixture.detectChanges();
      expect(sliderElement!.classList).not.toContain('ant-slider-disabled');
      expect(sliderInstance.nzDisabled).toBe(false);
      dispatchClickEventSequence(sliderNativeElement, 0.76);
      fixture.detectChanges();
      expect(sliderControl.value).toBe(76);

      testComponent.disable();
      fixture.detectChanges();
      expect(sliderElement!.classList).toContain('ant-slider-disabled');
      expect(sliderInstance.nzDisabled).toBe(true);
      dispatchSlideEventSequence(sliderNativeElement, 0.42, 0.19);
      fixture.detectChanges();
      expect(sliderControl.value).toBe(76);
    });

    it('should have the correct control state initially and after interaction', () => {
      // The control should start off valid, pristine, and untouched.
      expect(sliderControl.valid).toBe(true);
      expect(sliderControl.pristine).toBe(true);
      expect(sliderControl.touched).toBe(false);

      // After changing the value, the control should become dirty (not pristine),
      // but remain untouched.
      dispatchClickEventSequence(sliderNativeElement, 0.5);
      fixture.detectChanges();

      expect(sliderControl.valid).toBe(true);
      expect(sliderControl.pristine).toBe(false);
      expect(sliderControl.touched).toBe(false);

      // If the control has been visited due to interaction, the control should remain
      // dirty and now also be touched.
      sliderInstance.onTouched();
      fixture.detectChanges();

      expect(sliderControl.valid).toBe(true);
      expect(sliderControl.pristine).toBe(false);
      expect(sliderControl.touched).toBe(true);
    });
  });

  describe('signal forms (formField)', () => {
    let fixture: ComponentFixture<NzTestSliderInSignalFormComponent>;

    it('should display the initial value provided via [formField]', () => {
      fixture = TestBed.createComponent(NzTestSliderInSignalFormComponent);
      fixture.detectChanges();
      const slider = fixture.debugElement.query(By.directive(NzSliderComponent)).componentInstance;
      const handle = fixture.nativeElement.querySelector('.ant-slider-handle') as HTMLElement;
      expect(slider.value).toBe(1200);
      expect(slider.handles[0].offset).toBe(100);
      expect(slider.handles[0].value).toBe(1200);
      expect(handle.style.left).toBe('100%');
    });
  });

  describe('support keyboard event', () => {
    let fixture: ComponentFixture<NzTestSliderKeyboardComponent>;
    let testComponent: NzTestSliderKeyboardComponent;

    beforeEach(() => {
      fixture = TestBed.createComponent(NzTestSliderKeyboardComponent);
      testComponent = fixture.componentInstance;
      fixture.detectChanges();

      getReferenceFromFixture(fixture);
    });

    it('should work for non-range slider', () => {
      dispatchKeyboardEvent(sliderNativeElement, 'keydown', RIGHT_ARROW);
      dispatchKeyboardEvent(sliderNativeElement, 'keydown', RIGHT_ARROW);
      dispatchKeyboardEvent(sliderNativeElement, 'keydown', LEFT_ARROW);

      expect(sliderInstance.value).toBe(1);
    });

    it('should work for range slider', () => {
      testComponent.range.set(true);
      sliderInstance.activeValueIndex = 0;
      fixture.detectChanges();

      dispatchKeyboardEvent(sliderNativeElement, 'keydown', RIGHT_ARROW);
      dispatchKeyboardEvent(sliderNativeElement, 'keydown', RIGHT_ARROW);
      fixture.detectChanges();

      expect(sliderInstance.value).toEqual([2, 100]);

      sliderInstance.activeValueIndex = 1;
      dispatchKeyboardEvent(sliderNativeElement, 'keydown', LEFT_ARROW);
      fixture.detectChanges();

      expect(sliderInstance.value).toEqual([2, 99]);
    });

    it('should trigger nzOnAfterChange', () => {
      const onChangeSpy = vi.fn();

      sliderInstance.nzOnAfterChange.subscribe(onChangeSpy);
      dispatchKeyboardEvent(sliderNativeElement, 'keydown', RIGHT_ARROW);
      fixture.detectChanges();

      expect(onChangeSpy).toHaveBeenCalledTimes(1);
    });

    it('should work for range slider when activeValueIndex is undefined', () => {
      testComponent.range.set(true);
      fixture.detectChanges();

      const handleElements = sliderNativeElement.querySelectorAll('nz-slider-handle');
      expect(handleElements.length).toBe(2);

      dispatchFakeEvent(handleElements[0]!, 'focusin');
      dispatchKeyboardEvent(sliderNativeElement, 'keydown', RIGHT_ARROW);
      fixture.detectChanges();

      expect(sliderInstance.value).toEqual([1, 100]);

      dispatchFakeEvent(handleElements[1]!, 'focusin');
      dispatchKeyboardEvent(sliderNativeElement, 'keydown', LEFT_ARROW);
      fixture.detectChanges();

      expect(sliderInstance.value).toEqual([1, 99]);
    });

    it('should not respond to keyboard event when disabled', () => {
      expect(sliderInstance.value).toBe(0);

      dispatchKeyboardEvent(sliderNativeElement, 'keydown', RIGHT_ARROW);
      expect(sliderInstance.value).toBe(1);

      testComponent.disabled.set(true);
      fixture.detectChanges();
      dispatchKeyboardEvent(sliderNativeElement, 'keydown', RIGHT_ARROW);
      expect(sliderInstance.value).toBe(1);

      testComponent.disabled.set(false);
      fixture.detectChanges();
      dispatchKeyboardEvent(sliderNativeElement, 'keydown', RIGHT_ARROW);
      expect(sliderInstance.value).toBe(2);
    });
  });

  testDirectionality(() => NzTestSliderComponent, By.css('.ant-slider'), 'ant-slider');
});

const styles = `
  ::ng-deep .ant-slider { display: block; position: relative; width: 100px; height: 12px; }
  ::ng-deep .ant-slider .ant-slider-rail { position: absolute; width: 100%; height: 4px; }
  ::ng-deep .ant-slider .ant-slider-track { position: absolute; height: 4px; }
  ::ng-deep .ant-slider .ant-slider-handle { position: absolute; margin-left: -7px; margin-top: -5px; width: 14px; height: 14px; }

  ::ng-deep .ant-slider-vertical { height: 100px; width: 12px; }
  ::ng-deep .ant-slider-vertical .ant-slider-rail { height: 100%; width: 4px; }
  ::ng-deep .ant-slider-vertical .ant-slider-track { width: 4px; }
`;

@Component({
  imports: [NzSliderModule],
  template: `<nz-slider [nzDisabled]="disabled()" [nzMax]="max()" />`,
  styles: [styles]
})
class NzTestSliderComponent {
  readonly disabled = signal(false);
  readonly max = signal(100);
}

@Component({
  imports: [NzSliderModule],
  template: `<nz-slider [nzMin]="min" [nzMax]="max" />`,
  styles: [styles]
})
class SliderWithMinAndMaxComponent {
  min = 4;
  max = 6;
}

@Component({
  imports: [FormsModule, NzSliderModule],
  template: `<nz-slider [ngModel]="26" />`,
  styles: [styles]
})
class SliderWithValueComponent {}

@Component({
  imports: [NzSliderModule],
  template: `<nz-slider [nzMarks]="marks" [nzRange]="range()" [nzDisabled]="disabled()" [nzMax]="max()" />`,
  styles: [styles]
})
class SliderWithMarksComponent {
  readonly max = signal(100);
  readonly range = signal(false);
  readonly disabled = signal(false);
  marks: Record<number, string> = { 100: '(100%)', 0: '(0%)' };
}

@Component({
  imports: [FormsModule, NzSliderModule],
  template: `<nz-slider [nzMin]="min()" [nzMax]="max()" [nzStep]="step()" [ngModel]="value()" />`,
  styles: [styles]
})
class SliderWithMinAndStepComponent {
  readonly min = signal(0.5);
  readonly max = signal(10.5);
  readonly step = signal(1);
  readonly value = signal(0.5);
}

@Component({
  imports: [NzSliderModule],
  template: `<nz-slider [nzStep]="step()" />`,
  styles: [styles]
})
class SliderWithStepComponent {
  readonly step = signal(25);
}

@Component({
  selector: 'nz-test-slider-with-value-smaller-than-min',
  imports: [FormsModule, NzSliderModule],
  template: `<nz-slider [ngModel]="3" [nzMin]="4" [nzMax]="6" />`,
  styles: [styles]
})
class SliderWithValueSmallerThanMinComponent {}

@Component({
  selector: 'nz-test-slider-with-value-zero',
  imports: [FormsModule, NzSliderModule],
  template: `<nz-slider [ngModel]="0" [nzMin]="-5" [nzMax]="5" />`,
  styles: [styles]
})
class SliderWithValueZeroComponent {}

@Component({
  selector: 'nz-test-slider-with-value-greater-than-max',
  imports: [FormsModule, NzSliderModule],
  template: `<nz-slider [ngModel]="7" [nzMin]="4" [nzMax]="6" />`,
  styles: [styles]
})
class SliderWithValueGreaterThanMaxComponent {}

@Component({
  selector: 'nz-test-vertical-slider',
  imports: [NzSliderModule],
  template: `<nz-slider nzVertical />`,
  styles: [styles]
})
class VerticalSliderComponent {}

@Component({
  selector: 'nz-test-reverse-slider',
  imports: [NzSliderModule],
  template: `
    <nz-slider nzReverse [nzMarks]="marks" />
    <nz-slider nzReverse nzRange />
    <nz-slider nzVertical nzReverse />
  `
})
class ReverseSliderComponent {
  marks: Record<number, string> = { 100: '(100%)', 0: '(0%)' };
}

@Component({
  selector: 'nz-test-reverse-slider-with-min-and-max',
  imports: [NzSliderModule],
  template: `<nz-slider [nzMin]="4" [nzMax]="6" nzReverse />`,
  styles: [styles]
})
class ReverseSliderWithMinAndMaxComponent {}

@Component({
  selector: 'nz-test-mixed-slider',
  imports: [NzSliderModule],
  template: `
    <nz-slider
      [nzRange]="range()"
      [nzStep]="step()"
      [nzMarks]="marks()"
      [nzDots]="dots()"
      [nzIncluded]="included()"
      [nzTipFormatter]="tipFormatter"
      [nzMin]="min()"
      [nzMax]="max()"
    />
  `,
  styles: [styles]
})
class MixedSliderComponent {
  readonly dots = signal(false);
  readonly included = signal(true);
  readonly marks = signal<Record<number, string>>({ 22: '(22%)', 36: '(36%)' });
  readonly max = signal(100);
  readonly min = signal(0);
  readonly range = signal(false);
  readonly step = signal<number | null>(1);

  tipFormatter(value: number): string {
    return `VALUE-${value}`;
  }
}

@Component({
  selector: 'nz-test-slider-with-form-control',
  imports: [ReactiveFormsModule, NzSliderModule],
  template: `
    <form>
      <nz-slider [formControl]="formControl" [nzDisabled]="disabled()" />
    </form>
  `,
  styles: [styles]
})
class SliderWithFormControlComponent {
  formControl = new FormControl(42);

  readonly disabled = signal(false);

  disable(): void {
    this.formControl.disable();
  }

  enable(): void {
    this.formControl.enable();
  }
}

@Component({
  imports: [FormField, NzSliderModule],
  template: `<nz-slider [formField]="myForm.width" [nzMin]="500" [nzMax]="1200" />`
})
class NzTestSliderInSignalFormComponent {
  readonly model = signal({ width: 1200 });
  readonly myForm = form(this.model);
}

@Component({
  selector: 'nz-test-slider-show-tooltip',
  imports: [FormsModule, NzSliderModule],
  template: `<nz-slider [nzTooltipVisible]="show()" [ngModel]="value" />`,
  styles: [styles]
})
class SliderShowTooltipComponent {
  readonly show = signal<NzSliderShowTooltip>('default');

  value = 0;
}

@Component({
  selector: 'nz-test-slider-keyboard',
  imports: [NzSliderModule],
  template: `<nz-slider [nzRange]="range()" [nzDisabled]="disabled()" />`
})
class NzTestSliderKeyboardComponent {
  readonly range = signal(false);
  readonly disabled = signal(false);
}

@Component({
  selector: 'nz-test-slider-show-template-tooltip',
  imports: [FormsModule, NzSliderModule],
  template: `
    <nz-slider [nzTooltipVisible]="show()" [ngModel]="value" [nzTipFormatter]="titleTemplate" />
    <ng-template #titleTemplate let-value>
      <span>Slider value: {{ value }}</span>
    </ng-template>
  `,
  styles: [styles]
})
class SliderShowTemplateTooltipComponent {
  readonly show = signal<NzSliderShowTooltip>('default');
  value = 0;
}

/**
 * Dispatches a click event sequence (consisting of moueseenter, click) from an element.
 * Note: The mouse event truncates the position for the click.
 *
 * @param sliderElement The sliderDOM element from which the event will be dispatched.
 * @param percentage The percentage of the slider where the click should occur. Used to find the
 * physical location of the click.
 * @param isRtl Whether or not in RTL direction
 */
function dispatchClickEventSequence(sliderElement: HTMLElement, percentage: number, isRtl: boolean = false): void {
  const trackElement = sliderElement.querySelector('.ant-slider-rail')!;
  const dimensions = trackElement.getBoundingClientRect();
  const x = dimensions.left + dimensions.width * (isRtl ? 1 - percentage : percentage);
  const y = dimensions.top + dimensions.height * (isRtl ? 1 - percentage : percentage);

  dispatchMouseenterEvent(sliderElement);
  dispatchMouseEvent(sliderElement, 'mousedown', x, y);
  dispatchMouseEvent(document, 'mouseup', x, y);
}

/**
 * Dispatches a slide event sequence (consisting of slidestart, slide, slideend) from an element.
 *
 * @param sliderElement The sliderDOM element from which the event will be dispatched.
 * @param startPercent The percentage of the slider where the slide will begin.
 * @param endPercent The percentage of the slider where the slide will end.
 * @param stick Whether stick on and not mouseup when move at the end
 */
function dispatchSlideEventSequence(
  sliderElement: HTMLElement,
  startPercent: number,
  endPercent: number,
  stick: boolean = false
): void {
  dispatchMouseenterEvent(sliderElement);
  dispatchSlideStartEvent(sliderElement, startPercent);
  dispatchSlideEvent(sliderElement, startPercent);
  dispatchSlideEvent(sliderElement, endPercent);
  if (!stick) {
    dispatchSlideEndEvent(sliderElement, endPercent);
  }
}

/**
 * Dispatches a slide event from an element.
 *
 * @param sliderElement The sliderDOM element from which the event will be dispatched.
 * @param percent The percentage of the slider where the slide will happen.
 */
function dispatchSlideEvent(sliderElement: HTMLElement, percent: number): void {
  const trackElement = sliderElement.querySelector('.ant-slider-rail')!;
  const dimensions = trackElement.getBoundingClientRect();
  const x = dimensions.left + dimensions.width * percent;
  const y = dimensions.top + dimensions.height * percent;

  dispatchMouseEvent(document, 'mousemove', x, y);
}

/**
 * Dispatches a slidestart event from an element.
 *
 * @param sliderElement The sliderDOM element from which the event will be dispatched.
 * @param percent The percentage of the slider where the slide will begin.
 */
function dispatchSlideStartEvent(sliderElement: HTMLElement, percent: number): void {
  const trackElement = sliderElement.querySelector('.ant-slider-rail')!;
  const dimensions = trackElement.getBoundingClientRect();
  const x = dimensions.left + dimensions.width * percent;
  const y = dimensions.top + dimensions.height * percent;

  dispatchMouseenterEvent(sliderElement);
  dispatchMouseEvent(sliderElement, 'mousedown', x, y);
}

/**
 * Dispatches a slideend event from an element.
 *
 * @param sliderElement The sliderDOM element from which the event will be dispatched.
 * @param percent The percentage of the slider where the slide will end.
 */
function dispatchSlideEndEvent(sliderElement: HTMLElement, percent: number): void {
  const trackElement = sliderElement.querySelector('.ant-slider-rail')!;
  const dimensions = trackElement.getBoundingClientRect();
  const x = dimensions.left + dimensions.width * percent;
  const y = dimensions.top + dimensions.height * percent;

  dispatchMouseEvent(document, 'mouseup', x, y);
}

/**
 * Dispatches a mouseenter event from an element.
 * Note: The mouse event truncates the position for the click.
 *
 * @param element The element from which the event will be dispatched.
 */
function dispatchMouseenterEvent(element: HTMLElement): void {
  const dimensions = element.getBoundingClientRect();
  const y = dimensions.top;
  const x = dimensions.left;

  dispatchMouseEvent(element, 'mouseenter', x, y);
}
