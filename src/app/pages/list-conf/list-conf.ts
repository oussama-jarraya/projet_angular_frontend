import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Interface pour typer les données d'une conférence
export interface Conference {
  id: number;
  picture: string;
  title: string;
  date: string;
  address: string;
  available_places: number;
}

@Component({
  selector: 'app-list-conf',
  imports: [CommonModule],
  templateUrl: './list-conf.html',
  styleUrl: './list-conf.css',
})
export class ListConf {
  // Liste statique des conférences
  conferences: Conference[] = [
    {
      id: 1,
      picture: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80',
      title: 'Angular Connect 2025',
      date: '15 Mars 2025',
      address: 'Palais des Congrès, Paris',
      available_places: 120,
    },
    {
      id: 2,
      picture: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=80',
      title: 'DevOps Days Tunis',
      date: '22 Avril 2025',
      address: 'Cité des Sciences, Tunis',
      available_places: 45,
    },
    {
      id: 3,
      picture: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=600&q=80',
      title: 'AI Summit 2025',
      date: '10 Mai 2025',
      address: 'Centre de Conférences, Casablanca',
      available_places: 0, // complet
    },
    {
      id: 4,
      picture: 'https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=600&q=80',
      title: 'Web3 & Blockchain Forum',
      date: '05 Juin 2025',
      address: 'Station F, Paris',
      available_places: 200,
    },
    {
      id: 5,
      picture: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?w=600&q=80',
      title: 'UX/UI Design Conference',
      date: '18 Juillet 2025',
      address: 'Le Dôme, Marseille',
      available_places: 32,
    },
    {
      id: 6,
      picture: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&q=80',
      title: 'Cloud Native Days',
      date: '12 Septembre 2025',
      address: 'Paris Expo, Porte de Versailles',
      available_places: 75,
    },
  ];
}
