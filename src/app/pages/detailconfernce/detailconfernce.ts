
import { Component, OnInit } from '@angular/core';
import { ConferenceService } from '../../services/conference-service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-detailconfernce',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './detailconfernce.html',
  styleUrl: './detailconfernce.css',
})
export class Detailconfernce implements OnInit {

  conference: Conference | undefined;

  constructor(
    private conferenceService: ConferenceService,
    private currentRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = Number(this.currentRoute.snapshot.params['id']);

    this.conference = this.conferenceService.List.find(
      (c: Conference) => c.id == id
    );

    console.log(this.conference);
  }
}
