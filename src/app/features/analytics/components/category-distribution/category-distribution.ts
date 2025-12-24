import { Component, signal, computed, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';
import { IRegistrationByEventType } from '../../../../core/models/analytics.model';
@Component({
    selector: 'app-category-distribution',
    imports: [CommonModule, ChartModule],
    templateUrl: './category-distribution.html',
    styleUrl: './category-distribution.scss',
})
export class CategoryDistribution {
    data = input.required<IRegistrationByEventType[]>();
    protected readonly chartOptions = signal({
        maintainAspectRatio: false,
        aspectRatio: 1,
        plugins: {
            legend: {
                position: 'right',
                labels: {
                    usePointStyle: true,
                    pointStyle: 'circle',
                    padding: 20,
                    color: '#525252',
                    font: {
                        size: 13,
                        weight: '500',
                    },
                },
            },
            tooltip: {
                backgroundColor: '#171717',
                padding: 12,
                cornerRadius: 8,
                displayColors: true,
            },
        },
        cutout: '0%',
    });

    protected readonly chartData = computed(() => {
        const backendData = this.data();

        return {
            labels: backendData.map((item) => item.eventType),
            datasets: [
                {
                    data: backendData.map((item) => item.count),
                    backgroundColor: [
                        '#171717',
                        '#404040',
                        '#737373',
                        '#A3A3A3',
                        '#D4D4D4',
                        '#F5F5F5',
                    ],
                    borderWidth: 2,
                    borderColor: '#ffffff',
                },
            ],
        };
    });
}
