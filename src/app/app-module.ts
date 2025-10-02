import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Heroes } from './heroes/heroes';

import { FormsModule } from '@angular/forms';
import { HeroDetail } from './hero-detail/hero-detail';
import { Messages } from './messages/messages';
import { DashboardComponent } from './dashboard/dashboard'; // <-- NgModel lives here
import { HttpClientModule } from '@angular/common/http';
import { HeroSearch } from './hero-search/hero-search';

@NgModule({
  declarations: [
    App,
    Heroes,
    HeroDetail,
    Messages,
    DashboardComponent,
    HeroSearch
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
