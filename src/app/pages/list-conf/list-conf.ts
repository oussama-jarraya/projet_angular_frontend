
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ConferenceService } from '../../services/conference-service';
import { RouterLink } from '@angular/router';
interface Conference {
  id:number;
  title: string;
  description: string;
  date: string;
  nbrMax: number;
  nbrReservation: number;
  picture: string;
}

@Component({
  selector: 'app-list-conf',
  standalone: true,
  imports: [FormsModule, CommonModule,RouterLink],
  templateUrl: './list-conf.html',
  styleUrl: './list-conf.css'
})

export class ListConf implements OnInit {

  list: Conference[] = [];
  searchTitle: string = '';
  uppercase: string = '';

  constructor(private confService: ConferenceService) {}

  ngOnInit(): void {
    this.list = this.confService.List;
  }

  participate(conf: Conference): void {
    if (conf.nbrReservation < conf.nbrMax) {
      conf.nbrReservation++;
    } else {
      alert("No more available places!");
    }
  }
}
