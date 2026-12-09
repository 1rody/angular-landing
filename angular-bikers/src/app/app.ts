import { Component, signal } from '@angular/core';
// imports de components
import { Navbar } from './components/layout/navbar/navbar';
import { Hero } from './components/sections/landing/hero/hero';
import { Showcase } from './components/sections/landing/showcase/showcase';

@Component({
  imports: [Navbar, Hero, Showcase],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Angular bikers');
}
