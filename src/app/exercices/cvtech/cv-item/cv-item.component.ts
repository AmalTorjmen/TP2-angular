import { NgOptimizedImage } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cv } from '../../../models/cv';

@Component({
  imports: [NgOptimizedImage, RouterLink],
  selector: 'app-cv-item',
  styleUrl: './cv-item.component.css',
  templateUrl: './cv-item.component.html',
})
export class CvItemComponent {
  cv = input.required<Cv>();
  imageSize = input(44);

  // false dans le panneau de détail, pour ne pas afficher le bouton « Détails » dedans
  showDetails = input(true);
  selectCv = output<Cv>();

  onClick(): void {
    this.selectCv.emit(this.cv());
  }
}
