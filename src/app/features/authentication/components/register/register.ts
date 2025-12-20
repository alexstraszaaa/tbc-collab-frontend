import { Component, computed, signal } from '@angular/core';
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

    private readonly INITIAL_TIMER = 300;
    public timerValue = signal(this.INITIAL_TIMER);
    private intervalId: any = null;

    public formattedTime = computed(() => {
        const totalSeconds = this.timerValue();
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;
        return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    });

    public canResend = computed(() => this.timerValue() === 0);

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
        this.stopTimer();
        this.timerValue.set(this.INITIAL_TIMER);

        this.intervalId = setInterval(() => {
            const current = this.timerValue();
            if (current > 0) {
                this.timerValue.set(current - 1);
            } else {
                this.stopTimer();
            }
        }, 1000);
    }

    private stopTimer() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }

    ngOnDestroy() {
        this.stopTimer();
    }

    public onOtpInput(event: Event, nextInput?: HTMLInputElement) {
        const input = event.target as HTMLInputElement;
        if (input.value && nextInput) {
            nextInput.focus();
        }
    }

    public onOtpKeyDown(event: KeyboardEvent, prevInput?: HTMLInputElement) {
        if (event.key === 'Backspace' && !(event.target as HTMLInputElement).value && prevInput) {
            prevInput.focus();
        }
    }

    onSubmit() {
        if (this.registerForm.valid) {
            this.loading.set(true);
        }
    }
}
