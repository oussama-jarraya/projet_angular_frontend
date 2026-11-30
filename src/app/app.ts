import { Component, signal } from '@angular/core';

import { Header } from './sharedComponents/header/header';
import { Footer } from './sharedComponents/footer/footer';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    Header,
    Footer,
    RouterOutlet
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})

export class App {
  protected readonly title = signal('frontendProject');
}
