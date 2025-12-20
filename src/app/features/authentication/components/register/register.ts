import { Component, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { CheckboxModule } from 'primeng/checkbox';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IDepartment } from '../../models/departments.model';
import { passwordMatchValidator } from '../../../../shared/validators/password.validator';
import { RouterLink } from '@angular/router';
@Component({
    selector: 'app-register',
    imports: [
        CommonModule,
        ReactiveFormsModule,
        ButtonModule,
        InputTextModule,
        PasswordModule,
        CheckboxModule,
        RouterLink,
    ],
    templateUrl: './register.html',
    styleUrl: './register.scss',
})
export class RegisterUser {
    public loading = signal(false);
    public otpSent = signal(false);

    private timerValue = signal(300);

    public departments: IDepartment[] = [
        { label: 'IT', value: 'IT' },
        { label: 'HR', value: 'HR' },
        { label: 'Marketing', value: 'MARKETING' },
    ];

    registerForm = new FormGroup(
        {
            firstName: new FormControl('', [Validators.required, Validators.minLength(2)]),
            lastName: new FormControl('', [Validators.required, Validators.minLength(3)]),
            email: new FormControl('', [Validators.required, Validators.email]),
            phone: new FormControl('', [
                Validators.required,
                Validators.pattern(/^\+?[1-9]\d{1,14}$/),
            ]),
            department: new FormControl(null, [Validators.required]),
            password: new FormControl('', [
                Validators.required,
                Validators.minLength(8),
                Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/),
            ]),
            confirmPassword: new FormControl('', [Validators.required]),
            agreeTerms: new FormControl(false, [Validators.requiredTrue]),
        },
        { validators: passwordMatchValidator }
    );
    public getErrorMessage(controlName: string): string | null {
        const control = this.registerForm.get(controlName);
        if (!control || !(control.invalid && (control.dirty || control.touched))) return null;

        if (control.hasError('required')) return 'This field is required';
        if (control.hasError('email')) return 'Invalid email format';
        if (control.hasError('minlength')) return 'Minimum 8 characters required';
        if (control.hasError('pattern')) {
            if (controlName === 'password')
                return 'Must include uppercase, lowercase, and a number';
            if (controlName === 'phone') return 'Invalid phone format';
        }
        if (this.registerForm.hasError('passwordMismatch') && controlName === 'confirmPassword') {
            return 'Passwords do not match';
        }
        return 'Invalid field';
    }

    public sendOTP() {
        this.otpSent.set(true);
        this.startTimer();
    }

    private startTimer() {
        const interval = setInterval(() => {
            if (this.timerValue() > 0) {
                this.timerValue.update((v) => v - 1);
            } else {
                clearInterval(interval);
            }
        }, 1000);
    }

    get formattedTime() {
        const minutes = Math.floor(this.timerValue() / 60);
        const seconds = this.timerValue() % 60;
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    onSubmit() {
        if (this.registerForm.valid) {
            this.loading.set(true);
        }
    }
}
