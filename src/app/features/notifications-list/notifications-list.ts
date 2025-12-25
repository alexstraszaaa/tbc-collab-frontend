import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { NotificationFilters } from './components/notification-filters/notification-filters';
import { NotificationItem } from './components/notification-item/notification-item';
import { INotification } from '../../core/models/notification.model';
import { Notification } from '../../core/services/notification';
import { finalize, tap } from 'rxjs';

@Component({
    selector: 'app-notifications-list',
    imports: [NotificationFilters, NotificationItem],
    templateUrl: './notifications-list.html',
    styleUrl: './notifications-list.scss',
})
export class NotificationsList implements OnInit {
    private notificationService = inject(Notification);

    private allNotifications = signal<INotification[]>([]);
    public activeFilter = signal('all');
    public activeSort = signal('date');
    public isLoading = signal(false);

    public visibleCount = signal(10);
    private readonly pageSize = 10;

    ngOnInit() {
        this.loadNotifications();
    }

    loadNotifications() {
        this.isLoading.set(true);
        this.notificationService
            .getNotifications(1, 100)
            .pipe(
                finalize(() => this.isLoading.set(false)),
                tap((res) => this.allNotifications.set(res.notifications))
            )
            .subscribe();
    }

    public filteredNotifications = computed(() => {
        let list = [...this.allNotifications()];
        const filter = this.activeFilter();
        const sort = this.activeSort();

        if (filter === 'unread') {
            list = list.filter((n) => !n.isRead);
        } else if (filter !== 'all') {
            list = list.filter((n) => n.type === filter);
        }

        list.sort((a, b) => {
            if (sort === 'date' || sort === 'recent') {
                return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
            } else {
                return a.title.localeCompare(b.title);
            }
        });

        return list;
    });

    public groupedNotifications = computed(() => {
        const visible = this.filteredNotifications().slice(0, this.visibleCount());
        const groups: Record<string, INotification[]> = {};

        visible.forEach((noti) => {
            const date = new Date(noti.createdAt);
            const today = new Date();
            let key = 'Earlier';

            if (date.toDateString() === today.toDateString()) key = 'Today';
            else if (date > new Date(today.setDate(today.getDate() - 7))) key = 'Recent';

            if (!groups[key]) groups[key] = [];
            groups[key].push(noti);
        });

        return Object.entries(groups);
    });

    handleMarkRead(id: number) {
        this.notificationService.markAsRead(id).subscribe(() => {
            this.allNotifications.update((list) =>
                list.map((n) => (n.id === id ? { ...n, isRead: true } : n))
            );
        });
    }

    public hasMore = computed(() => this.visibleCount() < this.filteredNotifications().length);

    public loadMore() {
        this.visibleCount.update((prev) => prev + this.pageSize);
    }

    public notificationStats = computed(() => {
        const all = this.allNotifications();
        return {
            all: all.length,
            unread: all.filter((n) => !n.isRead).length,
            Registration: all.filter((n) => n.type === 'Registration').length,
            Waitlisted: all.filter((n) => n.type === 'Waitlisted').length,
            Cancelled: all.filter((n) => n.type === 'Cancelled').length,
        };
    });
}
