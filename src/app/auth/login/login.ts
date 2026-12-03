import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { form, FormField, FormRoot, required, email, minLength } from '@angular/forms/signals';
import { blacklist } from '../validators/blacklist.validator';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  imports: [FormField, FormRoot],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected readonly loginError = signal<string | null>(null);

  private readonly credentials = signal({ email: '', password: '' });
  protected readonly loginForm = form(this.credentials, (f) => {
    required(f.email, { message: 'Email obligatoire' });
    email(f.email, { message: 'Email invalide' });
    blacklist(f.email);
    required(f.password, { message: 'Mot de passe obligatoire' });
    minLength(f.password, 4, { message: 'Au moins 4 caractères' });
  });

  protected onSubmit() {
    if (this.loginForm().invalid()) return;
    this.loginError.set(null);
    this.authService.login(this.credentials()).subscribe({
      next: () => {
        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
        this.router.navigateByUrl(returnUrl?.startsWith('/') ? returnUrl : '/cv');
      },
      error: () => this.loginError.set('Email ou mot de passe incorrect'),
    });
  }
}