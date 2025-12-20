import { Component, signal } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { CheckboxModule } from 'primeng/checkbox';
import { DropdownModule } from 'primeng/dropdown';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { IDepartment } from '../../models/departments.model';
import { validators } from 'tailwind-merge';
@Component({
    selector: 'app-register',
    imports: [
        CommonModule,
        ButtonModule,
        InputTextModule,
        PasswordModule,
        CheckboxModule,
        DropdownModule,
        ReactiveFormsModule,
    ],
    templateUrl: './register.html',
    styleUrl: './register.scss',
})
export class Register {
    public loading = signal(false);
    public otpSent = signal(false);

    private timerValue = signal(300);

    public departments: IDepartment[] = [
        { label: 'IT', value: 'IT' },
        { label: 'HR', value: 'HR' },
        { label: 'Marketing', value: 'MARKETING' },
    ];

    registerForm = new FormGroup({
        firstName: new FormControl('', [Validators.required, Validators.minLength(2)]),
        lastName: new FormControl('', [Validators.required, Validators.minLength(3)]),
        email: new FormControl('', [Validators.required, Validators.email]),
        phone: new FormControl('', [Validators.required, Validators.pattern(/^\+?[1-9]\d{1,14}$/)]),
        department: new FormControl(null, [Validators.required]),
        password: new FormControl('', [
            Validators.required,
            Validators.minLength(8),
            Validators.pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/),
        ]),
        confirmPassword: new FormControl('', [Validators.required]),
        agreeTerms: new FormControl(false, [Validators.requiredTrue])
    },validators: this.passwordMatchValidator);

    
}
