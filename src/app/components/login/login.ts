import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CustomerLoginRequest } from '../../dtos/customer.model';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  loginForm: FormGroup;
  isLoading = false;
  isError = false;
  showPassword = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  get email() {
    return this.loginForm.get('email')!;
  }
  get password() {
    return this.loginForm.get('password')!;
  }

  isFieldInvalid(field: string): boolean {
    const control = this.loginForm.get(field)!;
    return control.invalid && (control.dirty || control.touched);
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.isError = false;

    const credentials: CustomerLoginRequest = this.loginForm.value;

    // TODO: remplacer par votre service, ex: this.authService.login(credentials)
    console.log('Login attempt:', credentials);

    setTimeout(() => {
      this.isLoading = false;
      this.router.navigate(['/app', 'shop']);
      // Simuler une erreur pour la démo — remplacer par la vraie logique
      // this.isError = true;
    }, 1200);
  }
}
