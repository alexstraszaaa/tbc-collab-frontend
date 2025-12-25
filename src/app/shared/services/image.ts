import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { IImageUploadResponse } from '../models/image-payload.model';

@Injectable({
    providedIn: 'root',
})
export class ImageBackend {
    private http = inject(HttpClient);
    private readonly baseUrl = `${environment.apiUrl}/image`;

    public uploadImage(file: File): Observable<IImageUploadResponse> {
        const formData = new FormData();
        formData.append('file', file);

        return this.http.post<IImageUploadResponse>(`${this.baseUrl}/upload`, formData);
    }
}
