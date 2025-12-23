import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { IEvent, IEventQueryParams } from '../models/event.model';
import { catchError, finalize, tap } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class Event {
    private http = inject(HttpClient);
    private readonly baseUrl = `${environment.apiUrl}/events`;

    public events = signal<IEvent[]>([]);
    public loading = signal(false);

    getEvents(filters: IEventQueryParams = {}) {
        this.loading.set(true);

        let httpParams = new HttpParams();

        Object.entries(httpParams).forEach(([key, value]) => {
            if (value !== undefined && value !== null && value !== '') {
                httpParams = httpParams.set(key, value.toString());
            }
        });

        return this.http
            .get<IEvent[]>(this.baseUrl, {
                params: httpParams,
            })
            .pipe(
                tap((data) => this.events.set(data)),
                catchError((err) => {
                    console.error('There was error fetching events', err);
                    return [];
                }),
                finalize(() => this.loading.set(true))
            );
    }
}
