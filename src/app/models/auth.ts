
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  id: string;
  ttl: number;
  userId: number;
}
