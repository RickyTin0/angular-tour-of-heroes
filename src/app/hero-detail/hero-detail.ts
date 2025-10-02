import {Component, OnInit} from '@angular/core';
import {Heros} from '../heros';

import { ActivatedRoute } from '@angular/router';
import { Location } from '@angular/common';
import { Hero } from '../hero';

@Component({
  selector: 'app-hero-detail',
  standalone: false,
  templateUrl: './hero-detail.html',
  styleUrl: './hero-detail.css',
})
export class HeroDetail {
  heros: Heros | undefined

  constructor(
    private route: ActivatedRoute,
    private heroService: Hero,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.getHero();
  }

  getHero(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.heroService.getHero(id)
      .subscribe(heros => this.heros = heros);
  }

  goBack(): void {
    this.location.back();
  }

  save(): void {
  if (this.heros) {
    this.heroService.updateHero(this.heros)
      .subscribe(() => this.goBack());
  }
}

}
