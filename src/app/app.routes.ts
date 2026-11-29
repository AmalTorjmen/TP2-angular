import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'cv', pathMatch: 'full' },

  {
    path: 'ex1',
    title: 'Div coloré',
    loadComponent: () =>
      import('./exercices/ex1-color-div/ex1-color-div').then((m) => m.Ex1ColorDiv),
  },
  {
    path: 'ex2',
    title: 'TTC',
    loadComponent: () => import('./exercices/ex2-ttc/ex2-ttc').then((m) => m.Ex2Ttc),
  },
  {
    path: 'mini-word',
    title: 'Mini Word',
    loadComponent: () => import('./exercices/mini-word/mini-word').then((m) => m.MiniWord),
  },
  {
    path: 'rainbow',
    title: 'Arc-en-ciel',
    loadComponent: () =>
      import('./exercices/rainbow/rainbow-demo/rainbow-demo').then((m) => m.RainbowDemo),
  },
  {
    path: 'todo',
    title: 'Todo',
    loadComponent: () => import('./exercices/ex7-todo/ex7-todo').then((m) => m.Ex7Todo),
  },
  {
    path: 'week-todo',
    title: 'WeekTodo',
    loadComponent: () =>
      import('./exercices/ex8-week-todo/ex8-week-todo').then((m) => m.Ex8WeekTodo),
  },

    // CvTech : liste publique, détail protégé (le delete nécessite d'être connecté)
  {
    path: 'cv',
    children: [
      {
        path: '',
        title: 'CvTech',
        loadComponent: () => import('./exercices/cvtech/cvtech').then((m) => m.CvTech),
      },
      {
        path: ':id',
        title: 'Détail du CV',
        canActivate: [authGuard],
        loadComponent: () =>
          import('./exercices/cvtech/cv-detail-page/cv-detail-page').then(
            (m) => m.CvDetailPage,
          ),
      },
    ],
  },

  {
    path: 'login',
    title: 'Login',
    canActivate: [guestGuard],
    loadComponent: () => import('./auth/login/login').then((m) => m.Login),
  },

  { path: '**', redirectTo: 'cv' },
];