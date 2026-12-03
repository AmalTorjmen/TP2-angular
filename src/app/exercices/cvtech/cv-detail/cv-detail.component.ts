import { NgOptimizedImage } from '@angular/common';
import { Component, computed, input, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { Router, RouterLink } from '@angular/router';
import { EmbaucheService } from '../services/embauche.service';
import { CvService } from '../services/cv.service';
import { AuthService } from '../../../auth/auth.service';
import { ToastService } from '../../../core/toast/toast.service';

@Component({
  selector: 'app-cv-detail',
  imports: [NgOptimizedImage, RouterLink],
  templateUrl: './cv-detail.component.html',
  styleUrl: './cv-detail.component.css',
})
export class CvDetailComponent {

  
  id = input<string>();

  private readonly cvService = inject(CvService);
  private readonly embaucheService = inject(EmbaucheService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);
  protected readonly authService = inject(AuthService);

  
  readonly deleting = signal(false);

  
  readonly cvResource = rxResource({
    params: () => this.id(),
    stream: ({ params }) => this.cvService.getCvById(Number(params)),
  });

  readonly cv = computed(() => (this.cvResource.hasValue() ? this.cvResource.value() : null));

  //  true si le CV affiché est déjà dans la liste des embauchés
  readonly dejaEmbauche = computed(() => {
    const c = this.cv();
    return !!c && this.embaucheService.isHired(c);
  });

  embaucher(): void {
    const selectedCv = this.cv();
    if (selectedCv) {
      this.embaucheService.embaucher(selectedCv);
    }
  }


  // Suppression via l'API : le token est ajouté automatiquement par authInterceptor
  deleteCv(): void {
    const selectedCv = this.cv();
    if (!selectedCv) return;

    this.deleting.set(true);
    this.cvService.deleteCv(selectedCv.id).subscribe({
      next: () => {
        this.toast.success('CV supprimé.');
        this.router.navigate(['/cv']); // retour à la liste des CVs
      },
      error: () => {
        this.deleting.set(false);
        this.toast.error('Suppression impossible : vérifiez votre connexion ou reconnectez-vous.');
      },
    });
  }
}