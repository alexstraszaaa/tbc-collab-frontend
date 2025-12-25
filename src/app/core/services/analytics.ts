import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { finalize, Observable } from 'rxjs';
import { IAnalyticsSummary, IEventAnalyticsDetails } from '../models/analytics.model';

@Injectable({
    providedIn: 'root',
})
export class AnalyticsBackend {
    private http = inject(HttpClient);
    private readonly baseUrl = `${environment.apiUrl}/analytics`;

    public loading = signal(false);

    public getSummary(): Observable<IAnalyticsSummary> {
        this.loading.set(true);
        return this.http
            .get<IAnalyticsSummary>(`${this.baseUrl}/summary`)
            .pipe(finalize(() => this.loading.set(false)));
    }

    public getEventDetails(eventId: number): Observable<IEventAnalyticsDetails> {
        this.loading.set(true);
        return this.http
            .get<IEventAnalyticsDetails>(`${this.baseUrl}/events/${eventId}/details`)
            .pipe(finalize(() => this.loading.set(false)));
    }
}
