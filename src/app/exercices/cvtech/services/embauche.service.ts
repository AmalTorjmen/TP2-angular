import { computed, inject, signal, Service } from '@angular/core';
import { ToastService } from '../../../core/toast/toast.service';
import { Cv } from '../../../models/cv';



@Service()
export class EmbaucheService {

  // NOUVEAU : signal pour stocker les CV embauchés 
  // readonly pour ne pas permettre la modification directe depuis l'extérieur du service
  private readonly _hiredCvs = signal<Cv[]>([]);

  readonly hiredCvs = this._hiredCvs.asReadonly();

  readonly hiredCount = computed(() => this._hiredCvs().length);

  private readonly toast = inject(ToastService);

  //  NOUVEAU : savoir si un CV est déjà embauché (sert au bouton dans cv-detail)
  isHired(cv: Cv): boolean {
    return this._hiredCvs().some(hiredCv => hiredCv.id === cv.id);
  }

  //  MODIFIÉ : utilise isHired() et ne renvoie plus de boolean (plus besoin des alert)
  embaucher(cv: Cv): void {
    if (this.isHired(cv)) {
      return;
    }

    this._hiredCvs.update(cvs => [...cvs, cv]);

    if (this.hiredCount() > 3) {
      this.toast.error(`Budget dépassé ! ${this.hiredCount()} CV ont été embauchés.`);
    }
  }

  //  NOUVEAU : supprimer un CV de la liste des embauchés
  debaucher(cv: Cv): void {
    this._hiredCvs.update(cvs => cvs.filter(hiredCv => hiredCv.id !== cv.id));
  }
}
