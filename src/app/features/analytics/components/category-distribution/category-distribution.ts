import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';
@Component({
    selector: 'app-category-distribution',
    imports: [CommonModule, ChartModule],
    templateUrl: './category-distribution.html',
    styleUrl: './category-distribution.scss',
})
export class CategoryDistribution {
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
        return {
            labels: [
                'Team Building',
                'Workshops',
                'Sports',
                'Happy Friday',
                'Cultural',
                'Wellness',
            ],
            datasets: [
                {
                    data: [25, 30, 10, 15, 10, 10],
                    backgroundColor: [
                        '#171717',
                        '#404040',
                        '#737373',
                        '#A3A3A3',
                        '#D4D4D4',
                        '#F5F5F5',
                    ],
                    hoverBackgroundColor: [
                        '#000000',
                        '#262626',
                        '#525252',
                        '#858585',
                        '#BDBDBD',
                        '#E5E5E5',
                    ],
                    borderWidth: 0,
                },
            ],
        };
    });
}
