
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Conference {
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
  imports: [FormsModule, CommonModule],
  templateUrl: './list-conf.html',
  styleUrl: './list-conf.css'
})

export class ListConf implements OnInit {

  list: Conference[] = [];
  searchTitle: string = '';
  uppercase: string = '';

  ngOnInit(): void {
    this.list = [
      {
        title: "conference angular",
        description: "Angular workspace.",
        date: "12-09-2026",
        nbrMax: 20,
        nbrReservation: 19,
        picture: "https://dac.digital/wp-content/uploads/2023/05/angular-logo-1.png"
      },
      {
        title: "conference react",
        description: "React workspace.",
        date: "12-09-2026",
        nbrMax: 20,
        nbrReservation: 20,
        picture: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5agxXUSsI3J6nJYssKdxaZEO5xpTCsh4P6U4qKGXH2w&s=10"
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
    ];
  }

  participate(conf: Conference): void {
    if (conf.nbrReservation < conf.nbrMax) {
      conf.nbrReservation++;
    } else {
      alert("No more available places!");
    }
  }
}
