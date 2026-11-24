import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Notification } from '../../models/notifications';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notifications.html',
  styleUrl: './notifications.css'
})
export class Notifications {

  notifications: Notification[] = [
    {
      id: 1,
      message: 'Ahmed vous a envoyé une demande d’amitié.',
      date: '10:30',
      read: false
    },
    {
      id: 2,
      message: 'Votre réservation à la conférence Angular est confirmée.',
      date: '11:00',
      read: false
    },
    {
      id: 3,
      message: 'Sarra a accepté votre demande d’amitié.',
      date: 'Hier',
      read: true
    }
  ];

  markAsRead(notif: Notification) {
    notif.read = true;
  }

  deleteNotification(id: number) {
    this.notifications = this.notifications.filter(
      notif => notif.id !== id
    );
  }
}
