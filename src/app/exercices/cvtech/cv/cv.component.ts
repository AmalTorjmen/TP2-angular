import { Component, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { CvListComponent } from '../cv-list/cv-list.component';
import { Cv } from '../../../models/cv';
import { CvService } from '../services/cv.service';

@Component({
  selector: 'app-cv',
  imports: [CvListComponent], 
  templateUrl: './cv.component.html',
  styleUrl: './cv.component.css',
})
export class CvComponent {
  private readonly cvService = inject(CvService);

  readonly cvs = rxResource({
    stream: () => this.cvService.getCvs(),
    defaultValue: [],
  });

  readonly selectedCv = signal<Cv | null>(null); 

  onSelectCv(cv: Cv): void {
    this.selectedCv.set(cv); //
  }
}