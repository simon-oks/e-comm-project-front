import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { CustomerRequest } from '../../dtos/customer.model';
import { CustomerService } from '../../services/customer-service/customer-service';

@Component({
  selector: 'app-customers',
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './customers.html',
  styleUrl: './customers.scss',
})
export class Customers {
  customerForm: FormGroup;
  isLoading = false;
  isSuccess = false;

  private customerService = inject(CustomerService);

  constructor(private fb: FormBuilder) {
    this.customerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.pattern(/^[+\d\s\-().]{7,20}$/)]],
      address: [''],
    });
  }

  get name() {
    return this.customerForm.get('name')!;
  }
  get email() {
    return this.customerForm.get('email')!;
  }
  get phone() {
    return this.customerForm.get('phone')!;
  }
  get address() {
    return this.customerForm.get('address')!;
  }

  isFieldInvalid(field: string): boolean {
    const control = this.customerForm.get(field)!;
    return control.invalid && (control.dirty || control.touched);
  }

  onSubmit(): void {
    if (this.customerForm.invalid) {
      this.customerForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.isSuccess = false;

    const customer: CustomerRequest = this.customerForm.value;

    this.customerService.create(customer).subscribe({
      next: (response) => {
        console.log('Customer created successfully:', response);
        this.isLoading = false;
        this.isSuccess = true;
        this.customerForm.reset();

        setTimeout(() => (this.isSuccess = false), 3000);
      },
      error: (error) => {
        console.error('Error creating customer:', error);
        this.isLoading = false;
      },
    });
  }

  onReset(): void {
    this.customerForm.reset();
    this.isSuccess = false;
  }
}
