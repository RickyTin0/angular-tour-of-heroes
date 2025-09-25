import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HeroesComponent } from './heroes/heroes';

import { FormsModule } from '@angular/forms';
import { HeroDetail } from './hero-detail/hero-detail'; // <-- NgModel lives here

@NgModule({
  declarations: [
    App,
    HeroesComponent,
    HeroDetail
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
