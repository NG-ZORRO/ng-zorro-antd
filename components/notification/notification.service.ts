/**
 * Use of this source code is governed by an MIT-style license that can be
 * found in the LICENSE file at https://github.com/NG-ZORRO/ng-zorro-antd/blob/master/LICENSE
 */

import { inject, Injectable, TemplateRef } from '@angular/core';

import { NzConfigService } from 'ng-zorro-antd/core/config';
import type { NzSafeAny } from 'ng-zorro-antd/core/types';
import { NzMNService } from 'ng-zorro-antd/message';

import { NzNotificationContainerComponent } from './notification-container.component';
import type { NzNotificationComponent } from './notification.component';
import { NzNotificationContentType, NzNotificationData, NzNotificationDataOptions, NzNotificationRef } from './typings';

let notificationId = 0;

@Injectable({
  providedIn: 'root'
})
export class NzNotificationService extends NzMNService<NzNotificationContainerComponent> {
  protected componentPrefix = 'notification-';
  private readonly nzConfigService = inject(NzConfigService);

  protected override getZIndex(): number {
    return this.nzConfigService.getConfigForComponent('notification')?.nzZIndex ?? super.getZIndex();
  }

  success(
    title: string | TemplateRef<void>,
    content: NzNotificationContentType,
    options?: NzNotificationDataOptions
  ): NzNotificationRef {
    return this.create('success', title, content, options);
  }

  error(
    title: string | TemplateRef<void>,
    content: NzNotificationContentType,
    options?: NzNotificationDataOptions
  ): NzNotificationRef {
    return this.create('error', title, content, options);
  }

  info(
    title: string | TemplateRef<void>,
    content: NzNotificationContentType,
    options?: NzNotificationDataOptions
  ): NzNotificationRef {
    return this.create('info', title, content, options);
  }

  warning(
    title: string | TemplateRef<void>,
    content: NzNotificationContentType,
    options?: NzNotificationDataOptions
  ): NzNotificationRef {
    return this.create('warning', title, content, options);
  }

  blank(
    title: string | TemplateRef<void>,
    content: NzNotificationContentType,
    options?: NzNotificationDataOptions
  ): NzNotificationRef {
    return this.create('blank', title, content, options);
  }

  create(
    type: 'success' | 'info' | 'warning' | 'error' | 'blank' | string,
    title: string | TemplateRef<void>,
    content: NzNotificationContentType,
    options?: NzNotificationDataOptions
  ): NzNotificationRef {
    return this.createInstance({ type, title, content }, options);
  }

  template(
    template: TemplateRef<{
      $implicit: NzNotificationComponent;
      data: NzSafeAny;
    }>,
    options?: NzNotificationDataOptions
  ): NzNotificationRef {
    return this.createInstance({ template }, options);
  }

  protected generateMessageId(): string {
    return `${this.componentPrefix}-${notificationId++}`;
  }

  private createInstance(message: NzNotificationData, options?: NzNotificationDataOptions): NzNotificationRef {
    this.container = this.withContainer(NzNotificationContainerComponent);

    return this.container.create({
      ...message,
      ...{
        createdAt: new Date(),
        messageId: options?.nzKey || this.generateMessageId(),
        options
      }
    });
  }
}
