import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CheckboxModule } from 'primeng/checkbox';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { MessageModule } from 'primeng/message';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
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
    ],
    templateUrl: './login.html',
    styleUrl: './login.scss',
})
export class Login {
    loading = signal(false);

    loginForm = new FormGroup({
        email: new FormControl('', [Validators.required, Validators.email]),
        password: new FormControl('', [Validators.required,Validators.minLength(5)]),
        rememberMe: new FormControl(false),
    });

    onSubmit() {
        if (this.loginForm.valid) {
            this.loading.set(true);
            console.log(`________TEST`);
        }
    }
}
