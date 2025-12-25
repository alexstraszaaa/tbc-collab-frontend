import { HttpClient } from '@angular/common/http';
import { Component, inject, input } from '@angular/core';

@Component({
    selector: 'app-kpi-card',
    imports: [],
    templateUrl: './kpi-card.html',
    styleUrl: './kpi-card.scss',
})
export class KpiCard {
    label = input.required<string>();
    value = input.required<string | number>();
    icon = input<string>('pi pi-chart-bar');
    trendValue = input<number>(0);
}
