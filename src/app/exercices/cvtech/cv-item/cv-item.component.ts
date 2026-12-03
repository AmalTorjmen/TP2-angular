import { NgOptimizedImage } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Cv } from '../../../models/cv';

@Component({
  imports: [NgOptimizedImage],
  selector: 'app-cv-item',
  styleUrl: './cv-item.component.css',
  templateUrl: './cv-item.component.html',
})
export class CvItemComponent {
  cv = input.required<Cv>();
  imageSize = input(44);
  selectCv = output<Cv>();

  onClick(): void {
    this.selectCv.emit(this.cv());
  }
}
