import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

export interface Conference {
  title: string;
  description: string;
  date: string;
  nbrMax: number;
  nbrReservation: number;
  picture: string;
}

@Component({
  selector: 'app-list-conf',
  imports: [FormsModule, CommonModule],
  templateUrl: './list-conf.html',
  styleUrl: './list-conf.css',
})
export class ListConf implements OnInit {
  list: Conference[] = [];
  searchTitle: string = '';

  ngOnInit(): void {
    this.list = [
      {
        title: 'conferenceangular',
        description: 'Angular workspace.',
        date: '12-09-2026',
        nbrMax: 20,
        nbrReservation: 18,
        picture: 'https://angular.io/assets/images/logos/angular/angular.png',
      },
      {
        title: 'conference react',
        description: 'React workshop.',
        date: '15-10-2026',
        nbrMax: 30,
        nbrReservation: 30,
        picture: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
      },
    ];
  }

  get filteredList(): Conference[] {
    if (!this.searchTitle) return this.list;
    return this.list.filter(c =>
      c.title.toLowerCase().includes(this.searchTitle.toLowerCase())
    );
  }

  isFull(c: Conference): boolean {
    return c.nbrReservation >= c.nbrMax;
  }
}
