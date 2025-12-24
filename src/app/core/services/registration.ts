import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { finalize, map } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class Registration {
    private http = inject(HttpClient);
    private baseUrl = `${environment.apiUrl}/registrations`;
    public loading = signal(false);

    public getEventParticipants(eventId: number, status: string, page: number, size: number) {
        this.loading.set(true);

        const params = new HttpParams()
            .set('pageNumber', page.toString())
            .set('pageSize', size.toString());

        return this.http
            .get<any[]>(`${this.baseUrl}/event/${eventId}/participants/${status}`, {
                params,
                observe: 'response',
            })
            .pipe(
                map((res) => ({
                    items: res.body || [],
                    total: Number(res.headers.get('X-Total-Count')) || res.body?.length || 0,
                })),
                finalize(() => this.loading.set(false))
            );
    }

    public deleteRegistration(registrationId: number) {
        return this.http.delete(`${this.baseUrl}/${registrationId}`);
    }
}
