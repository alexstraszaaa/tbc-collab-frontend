import { Component, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChartModule } from 'primeng/chart';
import { SelectButtonModule } from 'primeng/selectbutton';

@Component({
    selector: 'app-registration-trend',
    imports: [CommonModule, ChartModule, SelectButtonModule, FormsModule],
    templateUrl: './registration-trend.html',
    styleUrl: './registration-trend.scss',
})
export class RegistrationTrend {
    readonly timeRangeOptions = signal([
        { label: 'Week', value: 'week' },
        { label: 'Month', value: 'month' },
        { label: 'Year', value: 'year' },
    ]);

    selectedRange = signal('month');
    readonly chartOptions = signal({
        maintainAspectRatio: false,
        aspectRatio: 0.6,
        plugins: {
            legend: { display: false },
            tooltip: {
                mode: 'index',
                intersect: false,
                backgroundColor: '#171717',
                padding: 12,
                cornerRadius: 8,
            },
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: { color: '#737373', font: { size: 12 } },
            },
            y: {
                border: { display: false },
                grid: { color: '#f5f5f5' },
                ticks: { color: '#737373', stepSize: 20 },
            },
        },
    });

    readonly chartData = computed(() => {
        const range = this.selectedRange();

        const datasets = {
            week: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                data: [45, 52, 38, 65, 48, 23, 15],
            },
            month: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                data: [120, 150, 135, 180],
            },
            year: {
                labels: [
                    'Jan',
                    'Feb',
                    'Mar',
                    'Apr',
                    'May',
                    'Jun',
                    'Jul',
                    'Aug',
                    'Sep',
                    'Oct',
                    'Nov',
                    'Dec',
                ],
                data: [450, 520, 600, 580, 720, 850, 910, 880, 950, 1100, 1050, 1200],
            },
        }[range as 'week' | 'month' | 'year'];

        return {
            labels: datasets.labels,
            datasets: [
                {
                    label: 'Registrations',
                    data: datasets.data,
                    fill: true,
                    borderColor: '#171717',
                    borderWidth: 3,
                    tension: 0.4,
                    pointRadius: 0,
                    pointHoverRadius: 6,
                    backgroundColor: 'rgba(23, 23, 23, 0.03)',
                },
            ],
        };
    });
}
