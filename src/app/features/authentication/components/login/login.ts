import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CheckboxModule } from 'primeng/checkbox';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { MessageModule } from 'primeng/message';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';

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

    public loading = signal(false);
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
        if (this.loginForm.valid) {
            this.loading.set(true);
            console.log(this.loginForm.getRawValue(), `________TEST`);

            const { email, password } = this.loginForm.value;

            if (email === MOCK_CREDENTIALS.email && password === MOCK_CREDENTIALS.password) {
              localStorage.setItem('currentUser',JSON.stringify(this.loginForm.getRawValue()))
                console.log('Login Success');
                this.router.navigate(['/dashboard']);
            } else {
                this.loading.set(false);
                alert('Invalid email or password');
            }
        }
    }
}
