import { Component, signal } from '@angular/core';
// imports de components
import { Navbar } from './components/layout/navbar/navbar';
import { Hero } from './components/sections/landing/hero/hero';
import { Showcase } from './components/sections/landing/showcase/showcase';
import { Model01 } from './components/sections/landing/model-showcase/model-01/model01';
import { Cookies } from './components/sections/landing/cookies/cookies';

@Component({
  imports: [Navbar, Hero, Showcase, Model01, Cookies],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Angular bikers');
}
