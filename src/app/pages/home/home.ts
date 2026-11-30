import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-home',
  imports: [FormsModule,CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})

export class Home {
  list: Conference[] ;
  searchTitle:string;
  uppercase: string;
  constructor(private confService: ConferenceService) {
  }
  ngOnInit() {
    this.list=this.confService.List;
  }
  participate(conf:Conference){
    conf.nbrReservation++;
  }
}

