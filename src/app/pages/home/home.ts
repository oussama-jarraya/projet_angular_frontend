import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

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
  constructor() {
  }
  ngOnInit() {
    this.list=[
      { title:"conferenceangular",
        description: "Angular workspace.",
        date: "12-09-2026",
        nbrMax: 20,
        nbrReservation: 18,
       picture:"https://www.google.com/imgres?q=angular&imgurl=https%3A%2F%2Fdac.digital%2Fwp-content%2Fuploads%2F2023%2F05%2Fangular-logo-1.png&imgrefurl=https%3A%2F%2Fdac.digital%2Ftechnology%2Fangular-2%2F&docid=BLQbFVp7uTL96M&tbnid=-tXaGTITimKZvM&vet=12ahUKEwiEztLU3J2YAxXYqCcCHW3SLAUQnPAOegQINRAA..i&w=2048&h=2048&hcb=2&ved=2ahUKEwiEztLU3J2YAxXYqCcCHW3SLAUQnPAOegQINRAA"
      },
        { title:"conference react",
          description: "reac workspace.",
          date: "12-09--2026",
          nbrMax: 20,
          nbrReservation: 20,
          picture:"s://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5agxXUSsI3J6nJYssKdxaZEO5xpTCsh4P6U4qKGXH2w&s=10"
        },
      {
        title: "conference python",
        description: "Python programming and Data Science.",
        date: "15-09-2026",
        nbrMax: 30,
        nbrReservation: 12,
        picture: "https://www.python.org/static/community_logos/python-logo.png"
      },
      {
        title: "conference spring boot",
        description: "Building REST APIs with Spring Boot.",
        date: "20-09-2026",
        nbrMax: 25,
        nbrReservation: 10,
        picture: "https://spring.io/img/spring.svg"
      },
      {
        title: "conference machine learning",
        description: "Introduction to Artificial Intelligence and Machine Learning.",
        date: "25-09-2026",
        nbrMax: 40,
        nbrReservation: 18,
        picture: "https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg"
      },
      {
        title: "conference cloud computing",
        description: "Cloud computing and Docker technologies.",
        date: "30-09-2026",
        nbrMax: 35,
        nbrReservation: 32,
        picture: "https://www.docker.com/wp-content/uploads/2022/03/Moby-logo.png"
      }
    ]
  }
  participate(conf:Conference){
    conf.nbrReservation++;
  }
}

