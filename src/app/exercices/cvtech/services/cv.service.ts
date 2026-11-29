import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable, catchError, of, throwError } from 'rxjs';
import { CVS_URL } from '../../../core/config/api.config';
import { ToastService } from '../../../core/toast/toast.service';
import { Cv } from '../../../models/cv';
import { FAKE_CVS } from '../data/fake-cvs';

/** Seul point d'accès aux données des CVs : les composants ignorent leur origine. */
@Service()
export class CvService {
  private readonly http = inject(HttpClient);
  private readonly toast = inject(ToastService);

  getCvs(): Observable<Cv[]> {
    return this.http.get<Cv[]>(CVS_URL).pipe(
      catchError(() => {
        this.toast.error('Problème avec l’API : affichage de CVs fictifs.');
        return of(FAKE_CVS);
      }),
    );
  }

  getCvById(id: number): Observable<Cv> {
    return this.http.get<Cv>(`${CVS_URL}/${id}`).pipe(
      catchError((error: unknown) => {
        const fakeCv = FAKE_CVS.find((cv) => cv.id === id);
        this.toast.error(
          fakeCv ? 'Problème avec l’API : affichage d’un CV fictif.' : 'CV introuvable.',
        );
        return fakeCv ? of(fakeCv) : throwError(() => error);
      }),
    );
  }

  deleteCv(id: number): Observable<unknown> {
    return this.http.delete(`${CVS_URL}/${id}`); // le token sera ajouté par l'intercepteur de P5
  }
}
