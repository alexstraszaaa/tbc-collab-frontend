import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { IEvent, IEventQueryParams, IPaginatedResponse } from '../models/event.model';
import { catchError, finalize, map, Observable, of, tap } from 'rxjs';
import { IPagedParticipants, IParticipant } from '../../shared/models/participant.model';
import { ICategory } from '../../shared/models/category.model';

@Injectable({
    providedIn: 'root',
})
export class Event {
    private http = inject(HttpClient);
    private readonly baseUrl = `${environment.apiUrl}/events`;

    public events = signal<IEvent[]>([]);
    public loading = signal(false);

    public getEvents(filters: IEventQueryParams = {}): Observable<IEvent[]> {
        this.loading.set(true);

        let httpParams = new HttpParams();

        Object.entries(filters).forEach(([key, value]) => {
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
                    return of([]);
                }),
                finalize(() => this.loading.set(false))
            );
    }

    public getTrendingEvents(): Observable<IEvent[]> {
        this.loading.set(true);
        return this.http.get<IEvent[]>(`${this.baseUrl}/trending`).pipe(
            map((events) => events.map((e, i) => this.sanitizeEvent(e, i))),
            finalize(() => this.loading.set(false))
        );
    }

    public getEventById(id: number) {
        this.loading.set(true);
        return this.http
            .get<IEvent>(`${this.baseUrl}/${id}`)
            .pipe(finalize(() => this.loading.set(false)));
    }

    public getEventsByUserId(id: number): Observable<IEvent[]> {
        this.loading.set(true);

        return this.http.get<IEvent[]>(`${this.baseUrl}/me`).pipe(
            catchError((err) => {
                console.error('Error fetching my events:', err);
                return of([]);
            }),
            finalize(() => this.loading.set(false))
        );
    }

    public getAdminPagedEvents(
        page: number = 1,
        size: number = 10,
        filters: any = {}
    ): Observable<IPaginatedResponse<IEvent>> {
        this.loading.set(true);

        let params = new HttpParams()
            .set('pageNumber', page.toString())
            .set('pageSize', size.toString());

        Object.entries(filters).forEach(([key, value]) => {
            if (value !== undefined && value !== null && value !== '') {
                params = params.set(key, value.toString());
            }
        });

        return this.http
            .get<IPaginatedResponse<IEvent>>(`${this.baseUrl}/admin/paged`, { params })
            .pipe(
                map((response) => ({
                    ...response,
                    events: response.events.map((e) => this.sanitizeEvent(e)),
                })),
                catchError((err) => {
                    console.error('Admin Fetch Error:', err);
                    return of({ events: [], pageNumber: 1, pageSize: 10, totalItems: 0 });
                }),
                finalize(() => this.loading.set(false))
            );
    }

    public deleteEventById(id: number): Observable<IEvent> {
        this.loading.set(true);
        return this.http
            .delete<IEvent>(`${this.baseUrl}/${id}`)
            .pipe(finalize(() => this.loading.set(false)));
    }

    private sanitizeEvent(e: any, index: number = 0): IEvent {
        return {
            ...e,
            id: e.id || e.eventId || `event-fallback-${e.title}-${index}`,
            startDateTime:
                e.startDateTime?.length > 19 ? e.startDateTime.substring(0, 19) : e.startDateTime,
        };
    }

    public createEvent(event: any): Observable<IEvent> {
        this.loading.set(true);
        return this.http
            .post<IEvent>(this.baseUrl, event)
            .pipe(finalize(() => this.loading.set(false)));
    }

    public updateEvent(id: number, event: any): Observable<IEvent> {
        this.loading.set(true);
        return this.http
            .put<IEvent>(`${this.baseUrl}/${id}`, event)
            .pipe(finalize(() => this.loading.set(false)));
    }

    public getMyEvents(): Observable<IEvent[]> {
        this.loading.set(true);
        return this.http.get<IEvent[]>(`${this.baseUrl}/me`).pipe(
            map((events) => events.map((e, i) => this.sanitizeEvent(e, i))),
            finalize(() => this.loading.set(false))
        );
    }

    public clearEvents() {
        this.events.set([]);
    }

    public getCategories(): Observable<ICategory[]> {
        return this.http.get<ICategory[]>(`${this.baseUrl}/categories`);
    }
}
