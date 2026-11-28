import { Injectable, signal, computed } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface LoginResponse { id: string; ttl: number; userId: number; }

// VERSION PROVISOIRE (P4) : P5 la remplacera par la vraie version (HttpClient + localStorage)
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly token = signal<string | null>(null);
  readonly isLoggedIn = computed(() => !!this.token());

  login(c: { email: string; password: string }): Observable<LoginResponse> {
    console.log('login provisoire', c);
    this.token.set('fake-token');
    return of({ id: 'fake-token', ttl: 1209600, userId: 1 });
  }
  logout(): void { this.token.set(null); }
  getToken(): string | null { return this.token(); }
}