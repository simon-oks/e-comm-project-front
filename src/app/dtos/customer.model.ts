export interface CustomerRequest {
  name: string;
  email: string;
  phone: string;
  address: string;
}

export interface CustomerResponse {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  createdAt: string;
  updatedAt: string;
}

export interface CustomerLoginRequest {
  email: string;
  password: string;
}
