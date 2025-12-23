import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { AuthResponse, LoginRequest, RegisterRequest } from '../models/auth.model';
import { Observable, tap } from 'rxjs';

@Injectable({
    providedIn: 'root',
})
export class Auth {
    private http = inject(HttpClient);
    private readonly baseUrl = `${environment.apiUrl}/auth`;

    public currentUser = signal<AuthResponse | null>(
        JSON.parse(localStorage.getItem('user_session') || 'null')
    );

    public login(credentials: LoginRequest): Observable<AuthResponse> {
        return this.http
            .post<AuthResponse>(`${this.baseUrl}/login`, credentials)
            .pipe(tap((response) => this.setSession(response)));
    }

    public register(data: RegisterRequest): Observable<unknown> {
        return this.http.post(`${this.baseUrl}/register`, data);
    }

    private setSession(authResult: AuthResponse) {
        localStorage.setItem('token', authResult.token);
        localStorage.setItem('user_session', JSON.stringify(authResult));
        this.currentUser.set(authResult);
    }

    public logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('user_session');
        this.currentUser.set(null);
    }
}
