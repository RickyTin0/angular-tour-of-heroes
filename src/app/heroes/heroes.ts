import { Component } from '@angular/core';

import {
  /* . . . */
  NgFor,
  NgIf,
  UpperCasePipe,
  /* . . . */
} from '@angular/common';


import { Hero } from '../hero';
import {HEROES} from '../mock-heroes';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-heroes',
  standalone: true,
  templateUrl: './heroes.html',
  styleUrl: './heroes.css',
  imports: [
    NgFor,
    FormsModule,
    NgIf,
    UpperCasePipe,
  ],
})
export class HeroesComponent {
  heroes = HEROES;
  selectedHero?: Hero;
  
  onSelect(hero: Hero): void {
  this.selectedHero = hero;
}
}
