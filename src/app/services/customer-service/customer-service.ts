import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { CustomerLoginRequest, CustomerRequest, CustomerResponse } from '../../dtos/customer.model';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  private BASE_URL = `${environment.apiUrl}/customer-service/customers`;

  constructor(private http: HttpClient) {}

  public create(request: CustomerRequest): Observable<CustomerResponse> {
    return this.http.post<CustomerResponse>(`${this.BASE_URL}`, request);
  }

  public login(request: CustomerLoginRequest): Observable<CustomerResponse> {
    return this.http.post<CustomerResponse>(`${this.BASE_URL}/login`, request);
  }
}
