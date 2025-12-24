import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Select } from 'primeng/select';
import { ButtonModule } from 'primeng/button';
import { KpiCard } from './components/kpi-card/kpi-card';
import { RegistrationTrend } from './components/registration-trend/registration-trend';
import { CategoryDistribution } from './components/category-distribution/category-distribution';
import { TopEvents } from './components/top-events/top-events';
import { TopDepartments } from './components/top-departments/top-departments';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { tap } from 'rxjs';
import { AnalyticsBackend } from '../../core/services/analytics';

@Component({
    selector: 'app-analytics',
    imports: [
        CommonModule,
        FormsModule,
        Select,
        ButtonModule,
        KpiCard,
        RegistrationTrend,
        CategoryDistribution,
        TopEvents,
        TopDepartments,
    ],
    templateUrl: './analytics.html',
    styleUrl: './analytics.scss',
})
export class Analytics implements OnInit {
    private analyticsService = inject(AnalyticsBackend);
    private destroyRef = inject(DestroyRef);

    readonly kpis = signal([
        { label: 'Total Registrations', value: '0', icon: 'pi pi-users', trend: 0 },
        { label: 'Active Participants', value: '0', icon: 'pi pi-user', trend: 0 },
        { label: 'Cancellation Rate', value: '0%', icon: 'pi pi-user-minus', trend: 0 },
    ]);

    ngOnInit(): void {
        this.loadDashboardData();
    }

    onApplyFilters() {
        this.loadDashboardData();
    }

    private loadDashboardData() {
        this.analyticsService
            .getSummary()
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap((data) => {
                    this.kpis.set([
                        {
                            label: 'Total Registrations',
                            value: data.totalRegistrations.toString(),
                            icon: 'pi pi-users',
                            trend: 12.5,
                        },
                        {
                            label: 'Active Participants',
                            value: data.totalUniqueParticipants.toString(),
                            icon: 'pi pi-user',
                            trend: 8.2,
                        },
                        {
                            label: 'Cancellation Rate',
                            value: `${data.cancellationRate}%`,
                            icon: 'pi pi-user-minus',
                            trend: data.cancellationRate > 5 ? -1.4 : 0.5,
                        },
                    ]);
                })
            )
            .subscribe();
    }

    public readonly dateRanges = signal([
        { label: 'Last 7 Days', value: 7 },
        { label: 'Last 30 Days', value: 30 },
    ]);

    public readonly categories = signal([{ label: 'All Categories', value: null }]);

    public readonly statuses = signal([
        { label: 'All Status', value: null },
        { label: 'Active', value: 'active' },
    ]);
    public selectedRange = signal(30);
    public selectedCategory = signal(null);
    public selectedStatus = signal(null);
}
