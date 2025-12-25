import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
@Component({
    selector: 'app-forgot-password',
    imports: [CommonModule, ReactiveFormsModule, RouterLink, InputTextModule, ButtonModule],
    templateUrl: './forgot-password.html',
    styleUrl: './forgot-password.scss',
})
export class ForgotPassword {
    public loading = signal(false);
    public emailSent = signal(false);

    forgotPasswordForm = new FormGroup({
        email: new FormControl('', [Validators.required, Validators.email]),
    });

    public getErrorMessage(): string | null {
        const control = this.forgotPasswordForm.get('email');
        if (!control || !(control.invalid && (control.dirty || control.touched))) return null;
        if (control.hasError('required')) return 'Email is required';
        if (control.hasError('email')) return 'Invalid email format';
        return null;
    }

    onSubmit() {
    if (this.forgotPasswordForm.valid) {
      this.loading.set(true);
      console.log(`TEST___________________`)
      setTimeout(() => {
        this.loading.set(false);
        this.emailSent.set(true);
      }, 1500);
    }
  }
}
