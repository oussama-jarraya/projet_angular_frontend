import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  title : string;
  state:boolean;
  constructor(){
    this.title = 'home 4Das10'
    this.state = false;

  }
  ngOnInit() {

  }
  change(){
    this.title = 'home 4Das9';
    this.state = true;
  }
}
