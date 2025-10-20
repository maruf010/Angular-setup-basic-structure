import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { AuthService, LoginCredentials } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  loginForm: FormGroup;
  isLoading = signal(false);
  errorMessage = signal('');
  successMessage = signal('');
  showPassword = signal(false);

  constructor(
    private fb: FormBuilder,
    private authService: AuthService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.isLoading.set(true);
      this.errorMessage.set('');
      this.successMessage.set('');

      const credentials: LoginCredentials = this.loginForm.value;

      this.authService.login(credentials).subscribe({
        next: (response: { success: boolean; message: string; user?: any }) => {
          this.isLoading.set(false);
          if (response.success) {
            this.successMessage.set(response.message);
            // Redirect based on user role
            setTimeout(() => {
              if (response.user?.role === 'admin') {
                window.location.href = '/admin/products';
              } else {
                window.location.href = '/products';
              }
            }, 1500);
          } else {
            this.errorMessage.set(response.message);
          }
        },
        error: (error: any) => {
          this.isLoading.set(false);
          this.errorMessage.set('Login failed. Please try again.');
          console.error('Login error:', error);
        }
      });
    } else {
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched(): void {
    Object.keys(this.loginForm.controls).forEach(key => {
      const control = this.loginForm.get(key);
      control?.markAsTouched();
    });
  }

  getFieldError(fieldName: string): string {
    const field = this.loginForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) return `${fieldName} is required`;
      if (field.errors['email']) return 'Please enter a valid email';
      if (field.errors['minlength']) return `${fieldName} must be at least 6 characters`;
    }
    return '';
  }

  // Demo credentials for testing
  fillDemoCredentials(role: 'admin' | 'customer'): void {
    if (role === 'admin') {
      this.loginForm.patchValue({
        email: 'admin@ecommerce.com',
        password: 'password123'
      });
    } else {
      this.loginForm.patchValue({
        email: 'customer@ecommerce.com',
        password: 'password123'
      });
    }
  }

  togglePasswordVisibility(): void {
    this.showPassword.update(show => !show);
  }
}