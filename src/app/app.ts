import { Component, signal } from '@angular/core';
import { Header } from './sharedComponents/header/header';
import { Footer } from './sharedComponents/footer/footer';
import { Home } from './pages/home/home';
import { ListConf } from './pages/list-conf/list-conf';

@Component({
  selector: 'app-root',
  imports: [Header, Footer, Home, ListConf], // On importe les deux
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('frontendProject');
}
