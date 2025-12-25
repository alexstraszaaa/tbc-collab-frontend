import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { IDepartment } from '../models/department.model';
@Injectable({
    providedIn: 'root',
})
export class DepartmentsBackend {
    private http = inject(HttpClient);
    private baseUrl = `${environment.apiUrl}/departments`;

    public getDepartments(): Observable<IDepartment[]> {
        return this.http.get<IDepartment[]>(this.baseUrl);
    }
}
