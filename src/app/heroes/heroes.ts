import { Component, OnInit } from '@angular/core';

import { Heros } from '../heros';
import { Hero } from '../hero';

@Component({
  selector: 'app-heroes',
  standalone: false,
  templateUrl: './heroes.html',
  styleUrl: './heroes.css'
})

export class Heroes implements OnInit{
 heroes: Heros[] = [];

 constructor(private hero: Hero) { }

 ngOnInit(): void {
  this.getHeroes();
  }

  getHeroes(): void {
  this.hero.getHeroes()
      .subscribe(heroes => this.heroes = heroes);
  }

  add(name: string): void {
    name = name.trim();
    if (!name) { return; }
    this.hero.addHero({ name } as Heros)
      .subscribe(hero => {
        this.heroes.push(hero);
    });
  }

  delete(heros: Heros): void {
    this.heroes = this.heroes.filter(h => h !== heros);
    this.hero.deleteHero(heros.id).subscribe();
  }
}
