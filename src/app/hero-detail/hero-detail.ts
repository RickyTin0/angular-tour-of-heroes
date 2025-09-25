import {Component, Input} from '@angular/core';
import {Hero} from '../hero';
import { FormsModule } from '@angular/forms';
import { NgIf, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-hero-detail',
  standalone: true,
  templateUrl: './hero-detail.html',
  styleUrl: './hero-detail.css',
  imports: [FormsModule, NgIf, UpperCasePipe],
})
export class HeroDetail {
  @Input() hero?: Hero;
}
