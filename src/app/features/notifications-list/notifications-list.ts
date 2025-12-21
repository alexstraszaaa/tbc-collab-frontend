import { Component, computed, signal } from '@angular/core';
import { NotificationFilters } from './components/notification-filters/notification-filters';
import { NotificationItem } from './components/notification-item/notification-item';
import { INotification } from './models/notification.model';

export const MOCK_NOTIFICATIONS: INotification[] = [
    {
        id: 'n1',
        type: 'registration',
        title: 'Registration Confirmed',
        message:
            'You have successfully registered for the Annual Team Building Summit scheduled for January 18, 2025 at 09:00 AM.',
        timestamp: '2 hours ago',
        eventDate: 'Jan 18, 2025',
        eventTime: '09:00 AM',
        location: 'Grand Conference Hall',
        isRead: false,
    },
    {
        id: 'n2',
        type: 'reminder',
        title: 'Event Reminder',
        message:
            'The Q1 Product Strategy Sync starts in 30 minutes. Please ensure your microphone is working.',
        timestamp: '4 hours ago',
        eventDate: 'Feb 05, 2025',
        eventTime: '10:30 AM',
        location: 'Microsoft Teams',
        isRead: false,
    },
    {
        id: 'n3',
        type: 'update',
        title: 'Event Update',
        message: 'The location for AI in Enterprise Conference has been moved to Tech Lab 1.',
        timestamp: '1 day ago',
        eventDate: 'Mar 12, 2025',
        eventTime: '08:00 AM',
        location: 'Silicon Valley Tech Hub',
        isRead: false,
    },
    ...Array.from({ length: 12 }).map((_, i): INotification => {
        const id = i + 4;
        const types: ('registration' | 'reminder' | 'update')[] = [
            'registration',
            'reminder',
            'update',
        ];
        const currentType = types[i % 3];

        return {
            id: `n${id}`,
            type: currentType,
            title:
                currentType === 'registration'
                    ? 'Registration Confirmed'
                    : currentType === 'reminder'
                    ? 'Upcoming Event'
                    : 'Schedule Change',
            message: `This is a mock ${currentType} notification for testing the notifications list layout and filtering logic.`,
            timestamp: `${id} hours ago`,
            eventDate: 'Jan 25, 2025',
            eventTime: '06:00 PM',
            location: 'The Sky Lounge',
            isRead: true,
        };
    }),
];

@Component({
    selector: 'app-notifications-list',
    imports: [NotificationFilters, NotificationItem],
    templateUrl: './notifications-list.html',
    styleUrl: './notifications-list.scss',
})
export class NotificationsList {
    private allNotifications = signal<INotification[]>(MOCK_NOTIFICATIONS);

    public visibleCount = signal(5);
    public step = 5;

    public groupedNotifications = computed(() => {
        const visible = this.allNotifications().slice(0, this.visibleCount());

        const groups: { [key: string]: INotification[] } = {};

        visible.forEach((noti) => {
            const dateKey = noti.id === 'n1' || noti.id === 'n2' ? 'Today' : 'Earlier this week';
            if (!groups[dateKey]) groups[dateKey] = [];
            groups[dateKey].push(noti);
        });

        return Object.entries(groups);
    });

    public hasMore = computed(() => this.visibleCount() < this.allNotifications().length);

    public loadMore() {
        this.visibleCount.update((count) => count + this.step);
    }

    public handleMarkRead(id: string) {
        this.allNotifications.update((list) =>
            list.map((n) => (n.id === id ? { ...n, isRead: true } : n))
        );
    }
}
