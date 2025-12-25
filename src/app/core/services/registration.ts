import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { finalize, map, Observable } from 'rxjs';
import { IRegistration } from '../models/registration.model';

@Injectable({
    providedIn: 'root',
})
export class Registration {
    private http = inject(HttpClient);
    private baseUrl = `${environment.apiUrl}/registrations`;
    public loading = signal(false);

    public registerForEvent(eventId: number): Observable<IRegistration> {
        const body = { eventId: eventId };

        return this.http.post<IRegistration>(`${this.baseUrl}`, body);
    }

    public getEventParticipants(
        eventId: number,
        status: string,
        page: number,
        size: number
    ): Observable<{ items: IRegistration[]; total: number }> {
        this.loading.set(true);

        const params = new HttpParams()
            .set('pageNumber', page.toString())
            .set('pageSize', size.toString());

        return this.http
            .get<IRegistration[]>(`${this.baseUrl}/event/${eventId}/participants/${status}`, {
                params,
                observe: 'response',
            })
            .pipe(
                map((res) => {
                    const rawItems = res.body || [];
                    const items = rawItems.map((item) => ({
                        ...item,
                        id: item.id || (item as any).registrationId,
                        statusName: item.statusName || (item as any).status,
                    }));

                    return {
                        items,
                        total: Number(res.headers.get('X-Total-Count')) || items.length || 0,
                    };
                }),
                finalize(() => this.loading.set(false))
            );
    }

    public deleteRegistration(id: number): Observable<IRegistration> {
        return this.http.delete<IRegistration>(`${this.baseUrl}/${id}`);
    }
    
    public promoteUser(id: number): Observable<IRegistration> {
        return this.http.post<IRegistration>(`${this.baseUrl}/${id}/promote`, {});
    }
}
