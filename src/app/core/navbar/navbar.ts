import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Navbar {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly isLoggedIn = this.auth.isLoggedIn;

  // Ajouter une entrée ici = ajouter un lien dans la navbar
  // (Login / Logout sont gérés séparément selon l'état de connexion)
  protected readonly links = [
    { path: '/ex1', label: 'Div coloré' },
    { path: '/ex2', label: 'TTC' },
    { path: '/cv', label: 'CvTech' },
    { path: '/mini-word', label: 'Mini Word' },
    { path: '/rainbow', label: 'Arc-en-ciel' },
    { path: '/todo', label: 'Todo' },
    { path: '/week-todo', label: 'WeekTodo' },
  ] as const;

  protected logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}