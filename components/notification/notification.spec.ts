/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { OverlayContainer } from '@angular/cdk/overlay';
import { Platform } from '@angular/cdk/platform';
import { Component, TemplateRef, ViewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { vi } from 'vitest';

import { NzConfigService, provideNzConfig } from 'ng-zorro-antd/core/config';
import { dispatchEvent, dispatchMouseEvent } from 'ng-zorro-antd/core/testing';
import { provideNzIconsTesting } from 'ng-zorro-antd/icon/testing';

import { NzNotificationComponent } from './notification.component';
import { NzNotificationService } from './notification.service';

@Component({
  selector: 'nz-test-notification',
  template: `<ng-template let-data="data">test template content {{ data }}</ng-template>`
})
class NzTestNotificationComponent {
  @ViewChild(TemplateRef, { static: true }) demoTemplateRef!: TemplateRef<{
    $implicit: NzNotificationComponent;
    data: string;
  }>;
}

describe('notification', () => {
  let notificationService: NzNotificationService;
  let overlayContainer: OverlayContainer;
  let overlayContainerElement: HTMLElement;
  let fixture: ComponentFixture<NzTestNotificationComponent>;
  let configService: NzConfigService;

  function getMessageElement(): HTMLElement {
    return overlayContainerElement.querySelector('.ant-notification-notice') as HTMLElement;
  }

  // mock animationend event
  async function animationEnd(): Promise<void> {
    dispatchEvent(getMessageElement(), new AnimationEvent('animationend', { animationName: 'antNotificationFadeOut' }));
    await stabilize();
  }

  async function stabilize(ms?: number): Promise<void> {
    if (ms) vi.advanceTimersByTime(ms);
    await Promise.resolve();
    fixture.detectChanges();
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideNzConfig({ notification: { nzMaxStack: 2 } }), provideNzIconsTesting(), NzNotificationService]
    });
    notificationService = TestBed.inject(NzNotificationService);
    overlayContainer = TestBed.inject(OverlayContainer);
    configService = TestBed.inject(NzConfigService);
    fixture = TestBed.createComponent(NzTestNotificationComponent);
  });

  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());
  afterEach(() => notificationService.remove());

  it('should open a message box with success', () => {
    notificationService.success('test-title', 'SUCCESS');

    overlayContainerElement = overlayContainer.getContainerElement();
    expect(overlayContainerElement.textContent).toContain('SUCCESS');
    expect(overlayContainerElement.querySelector('.ant-notification-notice-icon-success')).not.toBeNull();
  });

  it('should open a message box success with custom template and data', () => {
    const template = fixture.componentInstance.demoTemplateRef;
    notificationService.success('test-title', template, { nzData: 'SUCCESS' });

    overlayContainerElement = overlayContainer.getContainerElement();
    expect(overlayContainerElement.textContent).toContain('SUCCESS');
    expect(overlayContainerElement.querySelector('.ant-notification-notice-icon-success')).not.toBeNull();
  });

  it('should open a message box with error', () => {
    notificationService.error('test-title', 'ERROR');

    overlayContainerElement = overlayContainer.getContainerElement();
    expect(overlayContainerElement.textContent).toContain('ERROR');
    expect(overlayContainerElement.querySelector('.ant-notification-notice-icon-error')).not.toBeNull();
  });

  it('should open a message box error with custom template and data', () => {
    const template = fixture.componentInstance.demoTemplateRef;
    notificationService.error('test-title', template, { nzData: 'ERROR' });

    overlayContainerElement = overlayContainer.getContainerElement();
    expect(overlayContainerElement.textContent).toContain('ERROR');
    expect(overlayContainerElement.querySelector('.ant-notification-notice-icon-error')).not.toBeNull();
  });

  it('should open a message box with warning', () => {
    notificationService.warning('test-title', 'WARNING');

    overlayContainerElement = overlayContainer.getContainerElement();
    expect(overlayContainerElement.textContent).toContain('WARNING');
    expect(overlayContainerElement.querySelector('.ant-notification-notice-icon-warning')).not.toBeNull();
  });

  it('should open a message box warning with custom template and data', () => {
    const template = fixture.componentInstance.demoTemplateRef;
    notificationService.warning('test-title', template, { nzData: 'WARNING' });

    overlayContainerElement = overlayContainer.getContainerElement();
    expect(overlayContainerElement.textContent).toContain('WARNING');
    expect(overlayContainerElement.querySelector('.ant-notification-notice-icon-warning')).not.toBeNull();
  });

  it('should open a message box with info', () => {
    notificationService.info('test-title', 'INFO');

    overlayContainerElement = overlayContainer.getContainerElement();
    expect(overlayContainerElement.textContent).toContain('INFO');
    expect(overlayContainerElement.querySelector('.ant-notification-notice-icon-info')).not.toBeNull();
  });

  it('should open a message box info with custom template and data', () => {
    const template = fixture.componentInstance.demoTemplateRef;
    notificationService.info('test-title', template, { nzData: 'INFO' });

    overlayContainerElement = overlayContainer.getContainerElement();
    expect(overlayContainerElement.textContent).toContain('INFO');
    expect(overlayContainerElement.querySelector('.ant-notification-notice-icon-info')).not.toBeNull();
  });

  it('should open a message box with blank', () => {
    notificationService.blank('test-title', 'BLANK');

    overlayContainerElement = overlayContainer.getContainerElement();
    expect(overlayContainerElement.textContent).toContain('BLANK');
    expect(overlayContainerElement.querySelector('.ant-notification-notice-icon')).toBeNull();
  });

  it('should open a message box blank with custom template and data', () => {
    const template = fixture.componentInstance.demoTemplateRef;
    notificationService.blank('test-title', template, { nzData: 'BLANK' });

    overlayContainerElement = overlayContainer.getContainerElement();
    expect(overlayContainerElement.textContent).toContain('BLANK');
    expect(overlayContainerElement.querySelector('.ant-notification-notice-icon')).toBeNull();
  });

  it('should auto closed by 1s', async () => {
    notificationService.create('', '', 'EXISTS', { nzDuration: 1000 });
    await stabilize();

    overlayContainerElement = overlayContainer.getContainerElement();
    expect(overlayContainerElement.textContent).toContain('EXISTS');

    vi.advanceTimersByTime(1000);
    await animationEnd();
    expect(overlayContainerElement.textContent).not.toContain('EXISTS');
  });

  it('should not destroy when hovered', async () => {
    notificationService.create('', '', 'EXISTS', { nzDuration: 2500 });
    await stabilize();

    overlayContainerElement = overlayContainer.getContainerElement();
    const messageElement = getMessageElement();
    dispatchMouseEvent(messageElement, 'mouseenter');
    await stabilize(2500);
    expect(overlayContainerElement.textContent).toContain('EXISTS');

    dispatchMouseEvent(messageElement, 'mouseleave');
    vi.advanceTimersByTime(2500);
    await animationEnd();
    expect(overlayContainerElement.textContent).not.toContain('EXISTS');
  });

  it('should not destroyed automatically but manually', async () => {
    const filledMessage = notificationService.success('title', 'SUCCESS', { nzDuration: 0 });
    fixture.detectChanges();

    await stabilize(5000);
    overlayContainerElement = overlayContainer.getContainerElement();
    expect(overlayContainerElement.textContent).toContain('SUCCESS');

    notificationService.remove(filledMessage.messageId);
    await stabilize();
    expect(overlayContainerElement.textContent).not.toContain('SUCCESS');
  });

  it('should keep the balance of messages length and then remove all', async () => {
    for (const id of [1, 2, 3]) {
      const content = `SUCCESS-${id}`;
      notificationService.success('', content);
      await stabilize();

      overlayContainerElement = overlayContainer.getContainerElement();
      expect(overlayContainerElement.textContent).toContain(content);
      if (id === 3) {
        expect(overlayContainerElement.textContent).not.toContain('SUCCESS-1');
        expect((notificationService as any).container.instances.length).toBe(2); // eslint-disable-line @typescript-eslint/no-explicit-any
      }
    }

    notificationService.remove();
    await stabilize();
    expect(overlayContainerElement.textContent).not.toContain('SUCCESS-3');
    expect((notificationService as any).container).toBeUndefined(); // eslint-disable-line @typescript-eslint/no-explicit-any
  });

  it('should destroy without animation', async () => {
    notificationService.error('', 'EXISTS', { nzDuration: 1000, nzAnimate: false });
    await stabilize(1000);
    overlayContainerElement = overlayContainer.getContainerElement();
    expect(overlayContainerElement.textContent).not.toContain('EXISTS');
  });

  it('should show with placement of topLeft', () => {
    configService.set('notification', { nzPlacement: 'topLeft' });
    notificationService.create('', '', 'EXISTS');
    fixture.detectChanges();
    overlayContainerElement = overlayContainer.getContainerElement();
    expect(overlayContainerElement.textContent).toContain('EXISTS');
    expect(overlayContainerElement.querySelector('.ant-notification-topLeft')).not.toBeNull();
  });

  it('should show with placement of top', () => {
    configService.set('notification', { nzPlacement: 'top' });
    notificationService.create('', '', 'EXISTS');
    fixture.detectChanges();
    overlayContainerElement = overlayContainer.getContainerElement();
    expect(overlayContainerElement.textContent).toContain('EXISTS');
    expect(overlayContainerElement.querySelector('.ant-notification-top')).not.toBeNull();
  });

  it('should show with placement of bottom', () => {
    configService.set('notification', { nzPlacement: 'bottom' });
    notificationService.create('', '', 'EXISTS');
    fixture.detectChanges();
    overlayContainerElement = overlayContainer.getContainerElement();
    expect(overlayContainerElement.textContent).toContain('EXISTS');
    expect(overlayContainerElement.querySelector('.ant-notification-bottom')).not.toBeNull();
  });

  it('should open a message box with template ref', () => {
    notificationService.template(fixture.componentInstance.demoTemplateRef, { nzData: 'data' });
    fixture.detectChanges();
    overlayContainerElement = overlayContainer.getContainerElement();
    expect(overlayContainerElement.textContent).toContain('test template content data');
  });

  it('should update an existing notification with use template ref when change nzData', async () => {
    notificationService.template(fixture.componentInstance.demoTemplateRef, { nzData: 'oldData', nzKey: 'exists' });
    overlayContainerElement = overlayContainer.getContainerElement();
    expect(overlayContainerElement.textContent).toContain('oldData');
    notificationService.template(fixture.componentInstance.demoTemplateRef, { nzData: 'newData', nzKey: 'exists' });
    await stabilize();
    expect(overlayContainerElement.textContent).toContain('newData');
  });

  it('should update an existing notification when keys are matched', async () => {
    let messageId: string | null;
    messageId = notificationService.create('', '', 'EXISTS', { nzKey: 'exists' }).messageId;
    overlayContainerElement = overlayContainer.getContainerElement();
    expect(overlayContainerElement.textContent).toContain('EXISTS');
    expect(messageId).toEqual('exists');

    messageId = notificationService.create('success', 'Title', 'SHOULD NOT CHANGE', { nzKey: 'exists' }).messageId;
    await stabilize();
    expect(messageId).toEqual('exists');
    expect(overlayContainerElement.textContent).not.toContain('EXISTS');
    expect(overlayContainerElement.textContent).toContain('Title');
    expect(overlayContainerElement.textContent).toContain('SHOULD NOT CHANGE');
    expect(overlayContainerElement.querySelector('.ant-notification-notice-icon-success')).not.toBeNull();
  });

  it('should receive `true` when it is closed by user', async () => {
    let onCloseFlag = false;

    const ref = notificationService.create('', '', 'close');
    ref.onClose.subscribe(user => {
      if (user) {
        onCloseFlag = true;
      }
    });

    overlayContainerElement = overlayContainer.getContainerElement();
    const closeEl = overlayContainerElement.querySelector('.ant-notification-notice-close')!;
    dispatchMouseEvent(closeEl, 'click');

    await animationEnd();
    expect(onCloseFlag).toBeTruthy();
  });

  it('should support configurable nzTop ', () => {
    configService.set('notification', { nzTop: 48 });
    notificationService.create('', '', 'TEST TOP');
    overlayContainerElement = overlayContainer.getContainerElement();
    const notificationContainers = overlayContainerElement.querySelectorAll(
      '.ant-notification'
    ) as NodeListOf<HTMLDivElement>;
    expect(notificationContainers[0].style.top).toBe('48px');
    expect(notificationContainers[0].style.bottom).toBeFalsy();
  });

  it('should support configurable nzBottom', () => {
    configService.set('notification', { nzPlacement: 'bottomLeft', nzBottom: '48px' });
    notificationService.create('', '', 'TEST BOTTOM');
    overlayContainerElement = overlayContainer.getContainerElement();
    const notificationContainers = overlayContainerElement.querySelectorAll(
      '.ant-notification'
    ) as NodeListOf<HTMLDivElement>;
    expect(notificationContainers[2].style.top).toBeFalsy();
    expect(notificationContainers[2].style.bottom).toBe('48px');
  });

  it('should support close icon', () => {
    notificationService.create('', '', 'ICON', { nzCloseIcon: 'home' });
    overlayContainerElement = overlayContainer.getContainerElement();
    expect(overlayContainerElement.querySelector('.anticon-home')).toBeTruthy();
  });

  describe('nzShowProgress', () => {
    function getProgressElement(): HTMLProgressElement | null {
      return overlayContainerElement.querySelector('.ant-notification-notice-progress');
    }

    it('should not render progress bar by default or when disabled', () => {
      notificationService.create('', '', 'DEFAULT', { nzDuration: 2000 });
      overlayContainerElement = overlayContainer.getContainerElement();
      expect(getProgressElement()).toBeNull();

      notificationService.remove();
      notificationService.create('', '', 'DISABLED', { nzDuration: 2000, nzShowProgress: false });
      expect(getProgressElement()).toBeNull();
    });

    it('should render progress bar when nzShowProgress is true and nzDuration > 0', () => {
      notificationService.create('', '', 'PROGRESS', { nzDuration: 2000, nzShowProgress: true });
      overlayContainerElement = overlayContainer.getContainerElement();

      const progressEl = getProgressElement();
      expect(progressEl).not.toBeNull();
      expect(progressEl?.max).toBe(100);
      expect(progressEl?.value).toBe(100);
      expect(progressEl?.getAttribute('aria-hidden')).toBe('true');
    });

    it('should not render progress bar when nzDuration is 0', () => {
      notificationService.create('', '', 'PERSISTENT', { nzDuration: 0, nzShowProgress: true });
      overlayContainerElement = overlayContainer.getContainerElement();
      expect(getProgressElement()).toBeNull();
    });

    it('should decrease progress value over time and close when finished', async () => {
      notificationService.create('', '', 'PROGRESS', { nzDuration: 2000, nzShowProgress: true });
      overlayContainerElement = overlayContainer.getContainerElement();

      await stabilize(1000);
      const midValue = getProgressElement()?.value ?? -1;
      expect(midValue).toBeGreaterThan(40);
      expect(midValue).toBeLessThan(60);

      vi.advanceTimersByTime(1000);
      await animationEnd();
      expect(overlayContainerElement.textContent).not.toContain('PROGRESS');
    });

    it('should pause and resume progress bar on hover when nzPauseOnHover is true', async () => {
      notificationService.create('', '', 'HOVER', { nzDuration: 2000, nzShowProgress: true, nzPauseOnHover: true });
      overlayContainerElement = overlayContainer.getContainerElement();
      const messageElement = getMessageElement();

      await stabilize(500);
      const pausedValue = getProgressElement()?.value ?? -1;
      expect(pausedValue).toBeGreaterThan(65);
      expect(pausedValue).toBeLessThan(85);

      dispatchMouseEvent(messageElement, 'mouseenter');
      await stabilize(3000);
      expect(overlayContainerElement.textContent).toContain('HOVER');
      expect(getProgressElement()?.value).toBeCloseTo(pausedValue, 0);

      dispatchMouseEvent(messageElement, 'mouseleave');
      await stabilize(500);
      const resumedValue = getProgressElement()?.value ?? -1;
      expect(resumedValue).toBeLessThan(pausedValue);
      expect(resumedValue).toBeGreaterThan(40);

      vi.advanceTimersByTime(1000);
      await animationEnd();
      expect(overlayContainerElement.textContent).not.toContain('HOVER');
    });

    it('should ignore redundant mouseenter and mouseleave events', async () => {
      notificationService.create('', '', 'REDUNDANT', { nzDuration: 2000, nzShowProgress: true });
      overlayContainerElement = overlayContainer.getContainerElement();
      const messageElement = getMessageElement();

      // mouseleave before mouseenter should be a no-op
      dispatchMouseEvent(messageElement, 'mouseleave');
      await stabilize(500);
      const valueBeforePause = getProgressElement()?.value ?? -1;
      expect(valueBeforePause).toBeGreaterThan(65);
      expect(valueBeforePause).toBeLessThan(85);

      // duplicate mouseenter should not corrupt remaining TTL or progress
      dispatchMouseEvent(messageElement, 'mouseenter');
      await stabilize(1000);
      const pausedValue = getProgressElement()?.value ?? -1;
      dispatchMouseEvent(messageElement, 'mouseenter');
      await stabilize(1000);
      expect(getProgressElement()?.value).toBeCloseTo(pausedValue, 0);
      expect(overlayContainerElement.textContent).toContain('REDUNDANT');

      dispatchMouseEvent(messageElement, 'mouseleave');
      vi.advanceTimersByTime(1500);
      await animationEnd();
      expect(overlayContainerElement.textContent).not.toContain('REDUNDANT');
    });

    it('should not pause progress bar on hover when nzPauseOnHover is false', async () => {
      notificationService.create('', '', 'NO_PAUSE', { nzDuration: 2000, nzShowProgress: true, nzPauseOnHover: false });
      overlayContainerElement = overlayContainer.getContainerElement();
      const messageElement = getMessageElement();

      dispatchMouseEvent(messageElement, 'mouseenter');
      await stabilize(1000);
      const midValue = getProgressElement()?.value ?? -1;
      expect(midValue).toBeGreaterThan(40);
      expect(midValue).toBeLessThan(60);

      vi.advanceTimersByTime(1000);
      await animationEnd();
      expect(overlayContainerElement.textContent).not.toContain('NO_PAUSE');
    });

    it('should support global nzShowProgress config and per-notification override', () => {
      configService.set('notification', { nzShowProgress: true });
      overlayContainerElement = overlayContainer.getContainerElement();

      notificationService.create('', '', 'GLOBAL_ON', { nzDuration: 2000 });
      expect(getProgressElement()).not.toBeNull();

      notificationService.remove();
      notificationService.create('', '', 'OVERRIDE_OFF', { nzDuration: 2000, nzShowProgress: false });
      expect(getProgressElement()).toBeNull();
    });

    it('should stop progress animation cleanly when closed manually', async () => {
      const ref = notificationService.create('', '', 'MANUAL_CLOSE', { nzDuration: 2000, nzShowProgress: true });
      overlayContainerElement = overlayContainer.getContainerElement();
      expect(getProgressElement()).not.toBeNull();

      const closeEl = overlayContainerElement.querySelector('.ant-notification-notice-close')!;
      const messageElement = getMessageElement();
      dispatchMouseEvent(closeEl, 'click');
      // Hover events fired during leave animation must be ignored
      dispatchMouseEvent(messageElement, 'mouseenter');
      dispatchMouseEvent(messageElement, 'mouseleave');
      await animationEnd();
      expect(overlayContainerElement.textContent).not.toContain('MANUAL_CLOSE');

      // Advancing timers after close should not throw
      await stabilize(3000);

      // Also verify service remove() cleans up cleanly
      const ref2 = notificationService.create('', '', 'SERVICE_REMOVE', { nzDuration: 2000, nzShowProgress: true });
      expect(getProgressElement()).not.toBeNull();
      notificationService.remove(ref2.messageId);
      await stabilize(3000);
      expect(overlayContainerElement.textContent).not.toContain('SERVICE_REMOVE');
      expect(ref.messageId).toBeTruthy();
    });

    it('should clamp progress to 0 and stop requesting frames when elapsed reaches duration', async () => {
      const rafSpy = vi.spyOn(globalThis, 'requestAnimationFrame');
      notificationService.create('', '', 'BOUNDARY', { nzDuration: 2000, nzShowProgress: true });
      overlayContainerElement = overlayContainer.getContainerElement();

      // Simulate a clock jump / tab wake-up before setTimeout fires
      vi.setSystemTime(Date.now() + 2000);
      const callsBefore = rafSpy.mock.calls.length;
      await stabilize(16);

      expect(getProgressElement()?.value).toBe(0);
      // After clamping to 0, no further progress RAF callback should be scheduled
      const stepCallsAfter = rafSpy.mock.calls.slice(callsBefore).filter(([cb]) => cb.name === 'step');
      expect(stepCallsAfter).toHaveLength(0);
      rafSpy.mockRestore();
    });

    it('should render progress bar for template notifications', () => {
      notificationService.template(fixture.componentInstance.demoTemplateRef, {
        nzData: 'TPL',
        nzDuration: 2000,
        nzShowProgress: true
      });
      overlayContainerElement = overlayContainer.getContainerElement();

      const progressEl = getProgressElement();
      expect(progressEl).not.toBeNull();
      expect(progressEl?.value).toBe(100);
      expect(overlayContainerElement.textContent).toContain('TPL');
    });
  });
});

describe('notification nzShowProgress on server platform', () => {
  let notificationService: NzNotificationService;
  let overlayContainer: OverlayContainer;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideNzConfig({ notification: { nzMaxStack: 2 } }),
        provideNzIconsTesting(),
        NzNotificationService,
        { provide: Platform, useValue: { isBrowser: false } }
      ]
    });
    notificationService = TestBed.inject(NzNotificationService);
    overlayContainer = TestBed.inject(OverlayContainer);
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    notificationService.remove();
  });

  it('should not schedule requestAnimationFrame when not running in a browser', () => {
    const rafSpy = vi.spyOn(globalThis, 'requestAnimationFrame');
    notificationService.create('', '', 'SSR', { nzDuration: 2000, nzShowProgress: true });

    const progressEl = overlayContainer
      .getContainerElement()
      .querySelector('.ant-notification-notice-progress') as HTMLProgressElement | null;
    expect(progressEl).not.toBeNull();
    expect(progressEl?.value).toBe(100);
    const stepCalls = rafSpy.mock.calls.filter(([cb]) => cb.name === 'step');
    expect(stepCalls).toHaveLength(0);
    rafSpy.mockRestore();
  });
});
