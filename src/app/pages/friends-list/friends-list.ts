import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Friend } from '../../models/friend';

@Component({
  selector: 'app-friends-list',
  imports: [CommonModule],
  templateUrl: './friends-list.html',
  styleUrl: './friends-list.css'
})
export class FriendsList {

  friends: Friend[] = [
    {
      id: 1,
      name: 'Ahmed',
      status: 'Online',
      picture: 'https://i.pravatar.cc/100?img=12'
    },
    {
      id: 2,
      name: 'Mohamed',
      status: 'Offline',
      picture: 'https://i.pravatar.cc/100?img=13'
    },
    {
      id: 3,
      name: 'Sarra',
      status: 'Online',
      picture: 'https://i.pravatar.cc/100?img=47'
    },
    {
      id: 4,
      name: 'Youssef',
      status: 'Offline',
      picture: 'https://i.pravatar.cc/100?img=15'
    }
  ];

}
