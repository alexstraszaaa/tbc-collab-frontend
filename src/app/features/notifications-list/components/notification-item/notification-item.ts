import { Component, input, output } from '@angular/core';
import { INotification } from '../../models/notification.model';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-notification-item',
    imports: [CommonModule],
    templateUrl: './notification-item.html',
    styleUrl: './notification-item.scss',
})
export class NotificationItem {
    notification = input.required<INotification>();
    markRead = output<string>();
    viewDetails = output<string>();

    onMarkRead(event: Event) {
        event.stopPropagation();
        this.markRead.emit(this.notification().id);
    }
}
