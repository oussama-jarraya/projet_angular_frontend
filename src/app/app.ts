import { Component, signal } from '@angular/core';

import { Header } from './sharedComponents/header/header';
import { Footer } from './sharedComponents/footer/footer';

import { Home } from './pages/home/home';
import { ListConf } from './pages/list-conf/list-conf';
import { UserProfile } from './pages/user-profile/user-profile';
import { FriendsList } from './pages/friends-list/friends-list';
import { Notifications } from './pages/notifications/notifications';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [Header, Footer, Home, ListConf, UserProfile, FriendsList, Notifications, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('frontendProject');
}
