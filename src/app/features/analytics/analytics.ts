import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Select } from 'primeng/select';
import { ButtonModule } from 'primeng/button';
import { KpiCard } from './components/kpi-card/kpi-card';
import { RegistrationTrend } from "./components/registration-trend/registration-trend";
import { CategoryDistribution } from "./components/category-distribution/category-distribution";
import { TopEvents } from "./components/top-events/top-events";
import { TopDepartments } from "./components/top-departments/top-departments";

@Component({
    selector: 'app-analytics',
    imports: [CommonModule, FormsModule, Select, ButtonModule, KpiCard, RegistrationTrend, CategoryDistribution, TopEvents, TopDepartments],
    templateUrl: './analytics.html',
    styleUrl: './analytics.scss',
})
export class Analytics {
    public readonly dateRanges = signal([
        { label: 'Last 7 Days', value: 7 },
        { label: 'Last 30 Days', value: 30 },
    ]);

    public readonly categories = signal([
        { label: 'All Categories', value: null },
        { label: 'Workshop', value: 'workshop' },
        { label: 'Social', value: 'social' },
    ]);

    public readonly statuses = signal([
        { label: 'All Events', value: null },
        { label: 'Active', value: 'active' },
        { label: 'Cancelled', value: 'cancelled' },
    ]);

    public selectedRange = signal(30);
    public selectedCategory = signal(null);
    public selectedStatus = signal(null);

    readonly kpis = signal([
        { label: 'Total Registrations', value: '847', icon: 'pi pi-users', trend: 12.5 },
        { label: 'Active Participants', value: '532', icon: 'pi pi-user', trend: 8.2 },
        { label: 'Cancellation Rate', value: '4.3%', icon: 'pi pi-user-minus', trend: -1.4 },
    ]);

    onApplyFilters() {
        const filters = {
            range: this.selectedRange(),
            category: this.selectedCategory(),
            status: this.selectedStatus(),
        };
        console.log('Applying Modern Filters:', filters);
    }
}
