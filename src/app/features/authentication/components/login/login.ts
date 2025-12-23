import { Component, DestroyRef, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CheckboxModule } from 'primeng/checkbox';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { MessageModule } from 'primeng/message';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { Auth } from '../../../../core/services/auth';
import { catchError, EMPTY, finalize, tap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
const MOCK_CREDENTIALS = {
    email: 'giorgi@gmail.com',
    password: 'paroli123',
};

@Component({
    selector: 'app-login',
    imports: [
        CommonModule,
        ReactiveFormsModule,
        CheckboxModule,
        ButtonModule,
        InputTextModule,
        PasswordModule,
        MessageModule,
        RouterLink,
    ],
    templateUrl: './login.html',
    styleUrl: './login.scss',
})
export class Login {
    private router = inject(Router);
    private authService = inject(Auth);
    private destroy$ = inject(DestroyRef);

    public loading = signal(false);
    public errorMessage = signal<string | null>(null);

    public loginForm = new FormGroup({
        email: new FormControl('', [Validators.required, Validators.email]),
        password: new FormControl('', [Validators.required, Validators.minLength(5)]),
        rememberMe: new FormControl(false),
    });

    public getErrorMessage(controlName: string): string | null {
        const control = this.loginForm.get(controlName);

        if (control && control.invalid && (control.dirty || control.touched)) {
            if (control.hasError('required')) return 'This field is required';
            if (control.hasError('email')) return 'Invalid email format';
            if (control.hasError('minlength')) {
                const requiredLength = control.errors?.['minlength']?.requiredLength;
                return `Password must be at least ${requiredLength} characters`;
            }
            return 'Invalid field';
        }

        return null;
    }

    public onSubmit() {
        if (this.loginForm.invalid) return;

        this.loading.set(true);
        this.errorMessage.set(null); // Clear previous errors

        const credentials = this.loginForm.getRawValue();

        this.authService
            .login({
                email: credentials.email!,
                password: credentials.password!,
            })
            .pipe(
                takeUntilDestroyed(this.destroy$),
                tap(() => this.router.navigate(['/home'])),
                catchError((err) => {
                    if (err.status === 401) {
                        this.errorMessage.set('Invalid email or password. Please try again.');
                    } else if (err.status === 0) {
                        this.errorMessage.set('Cannot connect to server. Check your internet.');
                    } else {
                        this.errorMessage.set('An unexpected error occurred.');
                    }

                    return EMPTY;
                }),
                finalize(() => this.loading.set(false))
            )
            .subscribe();
    }
}
