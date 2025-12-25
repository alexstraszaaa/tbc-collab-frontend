import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { INotificationResponse } from '../models/notification.model';

@Injectable({
    providedIn: 'root',
})
export class Notification {
    private http = inject(HttpClient);
    private readonly baseUrl = `${environment.apiUrl}/notifications`;

    getNotifications(page = 1, size = 100): Observable<INotificationResponse> {
        return this.http.get<INotificationResponse>(this.baseUrl, {
            params: { pageNumber: page, pageSize: size },
        });
    }

    markAsRead(id: number): Observable<void> {
        return this.http.put<void>(`${this.baseUrl}/${id}/read`, {});
    }

    getUnreadCount(): Observable<number> {
        return this.http.get<number>(`${this.baseUrl}/unread-count`);
    }
}
