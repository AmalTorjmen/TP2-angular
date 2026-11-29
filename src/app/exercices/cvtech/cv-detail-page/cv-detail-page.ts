import { Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../auth/auth.service';
import { ToastService } from '../../../core/toast/toast.service';
import { CvDetailComponent } from '../cv-detail/cv-detail.component';
import { CvService } from '../services/cv.service';

@Component({
  selector: 'app-cv-detail-page',
  imports: [CvDetailComponent, RouterLink],
  templateUrl: './cv-detail-page.html',
  styleUrl: './cv-detail-page.css',
})
export class CvDetailPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly cvService = inject(CvService);
  private readonly toast = inject(ToastService);
  protected readonly authService = inject(AuthService);

  // Route /cv/:id : le paramètre arrive en string, on le convertit en nombre
  private readonly id = Number(this.route.snapshot.paramMap.get('id'));

  // Charge le CV via CvService (API, avec repli sur les FAKE_CVS géré par P3)
  protected readonly cv = rxResource({
    stream: () => this.cvService.getCvById(this.id),
  });

  protected onDelete(): void {
    this.cvService.deleteCv(this.id).subscribe({
      next: () => {
        this.toast.success('CV supprimé');
        this.router.navigate(['/cv']); // retour à la liste
      },
      error: () => this.toast.error('Suppression impossible. Êtes-vous connecté ?'),
    });
  }
}
