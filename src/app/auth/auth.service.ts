
import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { LoginCredentials, LoginResponse } from '../models/auth';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl = 'https://apilb.tridevs.net/api/Users';

  private readonly token = signal<string | null>(
    localStorage.getItem('access_token')
  );

  readonly isLoggedIn = computed(() => !!this.token());

  login(credentials: LoginCredentials): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(
      `${this.apiUrl}/login`,
      credentials
    ).pipe(
      tap((response) => {
        this.token.set(response.id);
        localStorage.setItem('access_token', response.id);
      })
    );
  }

  logout(): void {
    this.token.set(null);
    localStorage.removeItem('access_token');
  }

  getToken(): string | null {
    return this.token();
  }
}
