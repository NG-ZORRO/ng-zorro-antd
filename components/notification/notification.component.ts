/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { Platform } from '@angular/cdk/platform';
import { NgTemplateOutlet } from '@angular/common';
import {
  Component,
  ElementRef,
  EventEmitter,
  inject,
  Input,
  OnInit,
  Output,
  signal,
  viewChild,
  ViewEncapsulation
} from '@angular/core';

import { NzOutletModule } from 'ng-zorro-antd/core/outlet';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzMNComponent } from 'ng-zorro-antd/message';

import { NzNotificationData } from './typings';

@Component({
  selector: 'nz-notification',
  exportAs: 'nzNotification',
  imports: [NzIconModule, NzOutletModule, NgTemplateOutlet],
  template: `
    <div
      #animationElement
      class="ant-notification-notice ant-notification-notice-closable"
      [style]="instance.options?.nzStyle || null"
      [class]="instance.options?.nzClass || ''"
      (click)="onClick($event)"
      (mouseenter)="onEnter()"
      (mouseleave)="onLeave()"
    >
      @if (instance.template) {
        <ng-template
          [ngTemplateOutlet]="instance.template!"
          [ngTemplateOutletContext]="{ $implicit: this, data: instance.options?.nzData }"
        />
      } @else {
        <div class="ant-notification-notice-content">
          <div class="ant-notification-notice-content">
            <div [class.ant-notification-notice-with-icon]="instance.type !== 'blank'">
              @switch (instance.type) {
                @case ('success') {
                  <nz-icon
                    nzType="check-circle"
                    class="ant-notification-notice-icon ant-notification-notice-icon-success"
                  />
                }
                @case ('info') {
                  <nz-icon
                    nzType="info-circle"
                    class="ant-notification-notice-icon ant-notification-notice-icon-info"
                  />
                }
                @case ('warning') {
                  <nz-icon
                    nzType="exclamation-circle"
                    class="ant-notification-notice-icon ant-notification-notice-icon-warning"
                  />
                }
                @case ('error') {
                  <nz-icon
                    nzType="close-circle"
                    class="ant-notification-notice-icon ant-notification-notice-icon-error"
                  />
                }
              }
              <div class="ant-notification-notice-message">
                <ng-container *nzStringTemplateOutlet="instance.title">
                  <div [innerHTML]="instance.title"></div>
                </ng-container>
              </div>
              <div class="ant-notification-notice-description">
                <ng-container
                  *nzStringTemplateOutlet="
                    instance.content;
                    context: { $implicit: this, data: instance.options?.nzData }
                  "
                >
                  <div [innerHTML]="instance.content"></div>
                </ng-container>
              </div>
              @if (instance.options?.nzButton; as btn) {
                <span class="ant-notification-notice-btn">
                  <ng-template [ngTemplateOutlet]="btn" [ngTemplateOutletContext]="{ $implicit: this }" />
                </span>
              }
            </div>
          </div>
        </div>
      }
      <a tabindex="0" class="ant-notification-notice-close" (click)="close()">
        <span class="ant-notification-notice-close-x">
          @if (instance.options?.nzCloseIcon) {
            <ng-container *nzStringTemplateOutlet="instance.options?.nzCloseIcon; let closeIcon">
              <nz-icon [nzType]="closeIcon" />
            </ng-container>
          } @else {
            <nz-icon nzType="close" class="ant-notification-close-icon" />
          }
        </span>
      </a>
      @if (showProgress()) {
        <progress class="ant-notification-notice-progress" max="100" [value]="percent()" aria-hidden="true"></progress>
      }
    </div>
  `,
  encapsulation: ViewEncapsulation.None
})
export class NzNotificationComponent extends NzMNComponent implements OnInit {
  private readonly platform = inject(Platform);

  @Input() instance!: Required<NzNotificationData>;
  @Input() index!: number;
  @Input() placement?: string;
  @Output() readonly destroyed = new EventEmitter<{ id: string; userAction: boolean }>();

  readonly animationElement = viewChild.required('animationElement', { read: ElementRef });
  protected readonly showProgress = signal(false);
  protected readonly percent = signal(100);
  protected readonly _animationKeyframeMap = {
    enter: [
      'antNotificationFadeIn',
      'antNotificationTopFadeIn',
      'antNotificationBottomFadeIn',
      'antNotificationLeftFadeIn'
    ],
    leave: 'antNotificationFadeOut'
  };
  protected readonly _animationClassMap = {
    enter: 'ant-notification-fade-enter',
    leave: 'ant-notification-fade-leave'
  };

  private progressRafId: number | null = null;
  private isPaused = false;
  private isDestroyed = false;

  constructor() {
    super();
    this.destroyRef.onDestroy(() => {
      this.stopProgressAnimation();
      this.instance.onClick.complete();
    });
  }

  override ngOnInit(): void {
    super.ngOnInit();

    const shouldShowProgress = !!this.instance.options?.nzShowProgress && this.options.nzDuration > 0;
    this.showProgress.set(shouldShowProgress);

    if (shouldShowProgress) {
      this.percent.set(100);
      this.startProgressAnimation();
    }
  }

  override onEnter(): void {
    if (this.isDestroyed) {
      return;
    }

    if (this.autoClose && this.options.nzPauseOnHover && !this.isPaused) {
      this.isPaused = true;
      super.onEnter();
      if (this.showProgress()) {
        this.stopProgressAnimation();
        this.updateProgressPercent(this.eraseTTL);
      }
    }
  }

  override onLeave(): void {
    if (this.isDestroyed) {
      return;
    }

    if (this.autoClose && this.options.nzPauseOnHover && this.isPaused) {
      this.isPaused = false;
      super.onLeave();
      if (this.showProgress() && this.eraseTTL > 0) {
        this.startProgressAnimation();
      }
    }
  }

  onClick(event: MouseEvent): void {
    this.instance.onClick.next(event);
  }

  close(): void {
    this.destroy(true);
  }

  protected override destroy(userAction: boolean = false): void {
    this.isDestroyed = true;
    this.stopProgressAnimation();
    super.destroy(userAction);
  }

  private startProgressAnimation(): void {
    if (!this.platform.isBrowser) {
      return;
    }

    this.stopProgressAnimation();
    const step = (): void => {
      const elapsed = Date.now() - this.eraseTimingStart!;
      const remaining = Math.max(0, this.eraseTTL - elapsed);
      this.updateProgressPercent(remaining);

      if (remaining > 0) {
        this.progressRafId = globalThis.requestAnimationFrame(step);
      } else {
        this.progressRafId = null;
      }
    };

    this.progressRafId = globalThis.requestAnimationFrame(step);
  }

  private stopProgressAnimation(): void {
    if (this.progressRafId !== null) {
      globalThis.cancelAnimationFrame(this.progressRafId);
      this.progressRafId = null;
    }
  }

  private updateProgressPercent(remaining: number): void {
    const nextPercent = Math.min(100, Math.max(0, (remaining / this.options.nzDuration) * 100));
    this.percent.set(nextPercent);
  }
}
