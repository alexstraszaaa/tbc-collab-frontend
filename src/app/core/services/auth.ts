import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { environment } from '../../../environments/environment';
import { AuthResponse, LoginRequest, RegisterRequest } from '../models/auth.model';
import { catchError, EMPTY, Observable, tap } from 'rxjs';
import { IUser } from '../models/user.model';
import { Router } from '@angular/router';
import { Event } from './event';

@Injectable({
    providedIn: 'root',
})
export class Auth {
    private http = inject(HttpClient);
    private router = inject(Router);
    private readonly baseUrl = `${environment.apiUrl}/auth`;
    private eventService = inject(Event);

    private _currentUser = signal<IUser | null>(null);
    public currentUser = this._currentUser.asReadonly();
    public isAuthenticated = signal<boolean>(!!localStorage.getItem('token'));

    constructor() {
        if (this.isAuthenticated()) {
            this.getMe().subscribe();
        }
    }

    public login(credentials: LoginRequest): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(`${this.baseUrl}/login`, credentials).pipe(
            tap((response) => {
                this.setSession(response);
                this.isAuthenticated.set(true);
                this.getMe().subscribe();
            })
        );
    }

    public getMe(): Observable<IUser> {
        return this.http.get<IUser>(`${this.baseUrl}/me`).pipe(
            tap((user) => {
                this._currentUser.set(user);
                // console.log(user);
            }),
            catchError((err) => {
                this.logout();
                return EMPTY;
            })
        );
    }

    public register(data: RegisterRequest): Observable<unknown> {
        return this.http.post(`${this.baseUrl}/register`, data);
    }

    private setSession(authResult: AuthResponse) {
        localStorage.setItem('token', authResult.token);
    }

    public logout() {
        localStorage.removeItem('token');
        this._currentUser.set(null);
        this.isAuthenticated.set(false);

        this.eventService.clearEvents();

        this.router.navigate(['/auth/login']);
    }
}
