import { Component, signal, computed, effect, input, model } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChartModule } from 'primeng/chart';
import { SelectButtonModule } from 'primeng/selectbutton';
import { IRegistrationTimeline } from '../../../../core/models/analytics.model';

@Component({
    selector: 'app-registration-trend',
    imports: [CommonModule, ChartModule, SelectButtonModule, FormsModule],
    templateUrl: './registration-trend.html',
    styleUrl: './registration-trend.scss',
})
export class RegistrationTrend {
    data = input.required<IRegistrationTimeline[]>();

    readonly timeRangeOptions = signal([
        { label: 'Week', value: 'week' },
        { label: 'Month', value: 'month' },
        { label: 'Year', value: 'year' },
    ]);

    selectedRange = model('month');
    readonly chartOptions = signal({
        maintainAspectRatio: false,
        aspectRatio: 0.6,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: '#171717',
                padding: 12,
                cornerRadius: 8,
            },
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: { color: '#737373', font: { size: 11 } },
            },
            y: {
                beginAtZero: true,
                border: { display: false },
                grid: { color: '#f5f5f5' },
                ticks: { color: '#737373', font: { size: 11 } },
            },
        },
    });

    readonly chartData = computed(() => {
        const timeline = this.data();

        return {
            labels: timeline.map((item) => {
                const date = new Date(item.date);
                return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            }),
            datasets: [
                {
                    label: 'Cumulative Registrations',
                    data: timeline.map((item) => item.cumulativeRegistrations),
                    fill: true,
                    borderColor: '#171717',
                    backgroundColor: 'rgba(23, 23, 23, 0.05)',
                    tension: 0.4,
                    pointRadius: 4,
                    pointBackgroundColor: '#fff',
                    pointBorderColor: '#171717',
                    pointBorderWidth: 2,
                },
            ],
        };
    });
}
