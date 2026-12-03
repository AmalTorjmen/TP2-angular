import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';

// Slice de routes de la feature CvTech
// /cv            -> liste des CVs
// /cv/detail/:id -> page de détail d'un CV (le :id est injecté dans le composant)
export const CV_ROUTES: Routes = [
  {
    path: 'cv',
    children: [
      {
        path: '',
        title: 'CvTech',
        loadComponent: () => import('./cvtech').then((m) => m.CvTech),
      },
      {
        path: 'detail/:id',
        title: 'Détail du CV',
        canActivate: [authGuard],
        loadComponent: () =>
          import('./cv-detail/cv-detail.component').then((m) => m.CvDetailComponent),
      },
    ],
  },
];
