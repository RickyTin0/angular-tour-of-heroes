import { Component, OnInit } from '@angular/core';
import { Heros } from '../heros';
import { Hero } from '../hero';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  standalone: false,
  styleUrls: [ './dashboard.css' ]
})
export class DashboardComponent implements OnInit {
  heroes: Heros[] = [];

  constructor(private hero: Hero) { }

  ngOnInit(): void {
    this.getHeroes();
  }

  getHeroes(): void {
    this.hero.getHeroes()
      .subscribe(heroes => this.heroes = heroes.slice(1, 5));
  }
}