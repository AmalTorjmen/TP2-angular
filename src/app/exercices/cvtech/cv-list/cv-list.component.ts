import { Component, input, output } from '@angular/core';
import {Cv} from '../../../models/cv';
import { CvItemComponent } from '../cv-item/cv-item.component';

@Component({
  imports: [CvItemComponent],
  selector: 'app-cv-list',
  styleUrl: './cv-list.component.css',
  templateUrl: './cv-list.component.html',
})

export class CvListComponent {
  title = input('Liste des CVs');
  imageSize = input(44);
  cvs = input<readonly Cv[]>([]);
  showDetails = input(true); 
  selectCv = output<Cv>();
  selectedCv = input<Cv | null>(null);

  onSelect(cv: Cv): void {
    this.selectCv.emit(cv);
  }
}