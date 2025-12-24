import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';

interface DepartmentData {
    name: string;
    totalEmployees: number;
    activeParticipants: number;
    participationRate: number;
    totalRegistrations: number;
    avgEvents: number;
    trend: number;
}

@Component({
    selector: 'app-top-departments',
    imports: [CommonModule, TableModule],
    templateUrl: './top-departments.html',
    styleUrl: './top-departments.scss',
})
export class TopDepartments {
    readonly departments = signal<DepartmentData[]>([
        {
            name: 'Engineering',
            totalEmployees: 120,
            activeParticipants: 89,
            participationRate: 74,
            totalRegistrations: 234,
            avgEvents: 2.6,
            trend: 8,
        },
        {
            name: 'Sales & Marketing',
            totalEmployees: 85,
            activeParticipants: 67,
            participationRate: 79,
            totalRegistrations: 186,
            avgEvents: 2.8,
            trend: 12,
        },
        {
            name: 'Human Resources',
            totalEmployees: 32,
            activeParticipants: 28,
            participationRate: 88,
            totalRegistrations: 94,
            avgEvents: 3.4,
            trend: 6,
        },
        {
            name: 'Finance',
            totalEmployees: 45,
            activeParticipants: 28,
            participationRate: 62,
            totalRegistrations: 67,
            avgEvents: 2.4,
            trend: 3,
        },
        {
            name: 'Operations',
            totalEmployees: 78,
            activeParticipants: 52,
            participationRate: 67,
            totalRegistrations: 134,
            avgEvents: 2.6,
            trend: 5,
        },
        {
            name: 'Product',
            totalEmployees: 65,
            activeParticipants: 43,
            participationRate: 66,
            totalRegistrations: 108,
            avgEvents: 2.5,
            trend: 7,
        },
        {
            name: 'Customer Success',
            totalEmployees: 75,
            activeParticipants: 35,
            participationRate: 47,
            totalRegistrations: 24,
            avgEvents: 1.9,
            trend: -2,
        },
    ]);
}
