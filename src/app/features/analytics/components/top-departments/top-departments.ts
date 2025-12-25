import { Component, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { IDepartmentAnalytics } from '../../../../core/models/analytics.model';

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
    departments = input.required<IDepartmentAnalytics[]>();
}
