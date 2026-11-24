
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css'
})
export class UserProfile {

  user = {
    id: 1,
    name: 'Oussama Jarraya',
    email: 'oussama@gmail.com',
    age: 22,
    profession: 'Computer Science Student',
    picture: 'https://media.licdn.com/dms/image/v2/D4D03AQEHtg6AIfAaVQ/profile-displayphoto-scale_400_400/B4DZ3O1iayGQAg-/0/1777291644706?e=1796860800&v=beta&t=qAXVd8fXWllQG8xnQd080k4b9rViYUcVo6xxvg-XPzA'
  };

}
