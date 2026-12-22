import { Component, inject } from '@angular/core';

import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzNotificationService } from 'ng-zorro-antd/notification';
import { NzSpaceModule } from 'ng-zorro-antd/space';

@Component({
  selector: 'nz-demo-notification-progress',
  imports: [NzButtonModule, NzSpaceModule],
  template: `
    <nz-space>
      <button *nzSpaceItem nz-button nzType="primary" (click)="createNotification(true)">Pause on hover</button>
      <button *nzSpaceItem nz-button nzType="primary" (click)="createNotification(false)">Don't pause on hover</button>
    </nz-space>
  `
})
export class NzDemoNotificationProgressComponent {
  private readonly notification = inject(NzNotificationService);

  createNotification(pauseOnHover: boolean): void {
    this.notification.blank(
      'Notification Title',
      'This is the content of the notification. This is the content of the notification. This is the content of the notification.',
      {
        nzShowProgress: true,
        nzPauseOnHover: pauseOnHover
      }
    );
  }
}
