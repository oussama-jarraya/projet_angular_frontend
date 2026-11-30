import { Injectable } from '@angular/core';
@Injectable({
  providedIn: 'root',
})
export class ConferenceService {
  List :Conference[] =[
    {
      id:1,
      title:"conferenceangular",
      description: "Angular workspace.",
      date: "12-09-2026",
      nbrMax: 20,
      nbrReservation: 18,
      picture:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKEuEEJ2EjIT8LmBrAW7DX-1UZMNOHsHp6QoOsw_08Jg&s=10"
      },
    {
      id:2,
      title:"conference react",
      description: "reac workspace.",
      date: "12-09--2026",
      nbrMax: 20,
      nbrReservation: 20,
      picture:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5agxXUSsI3J6nJYssKdxaZEO5xpTCsh4P6U4qKGXH2w&s=10"
    },
    {
      id:3,
      title: "conference python",
      description: "Python programming and Data Science.",
      date: "15-09-2026",
      nbrMax: 30,
      nbrReservation: 12,
      picture: "https://www.python.org/static/community_logos/python-logo.png"
    },
    {
      id:4,
      title: "conference spring boot",
      description: "Building REST APIs with Spring Boot.",
      date: "20-09-2026",
      nbrMax: 25,
      nbrReservation: 10,
      picture: "https://spring.io/img/spring.svg"
    },
    {
      id:5,
      title: "conference machine learning",
      description: "Introduction to Artificial Intelligence and Machine Learning.",
      date: "25-09-2026",
      nbrMax: 40,
      nbrReservation: 18,
      picture: "https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg"
    },
    {
      id:6,
      title: "conference cloud computing",
      description: "Cloud computing and Docker technologies.",
      date: "30-09-2026",
      nbrMax: 35,
      nbrReservation: 32,
      picture: "https://www.docker.com/wp-content/uploads/2022/03/Moby-logo.png"
    }
  ]

}
