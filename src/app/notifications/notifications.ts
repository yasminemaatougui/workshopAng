import { Component, inject } from '@angular/core';
import { AppStateService } from '../services/app-state.service';

@Component({
  selector: 'app-notifications',
  imports: [],
  templateUrl: './notifications.html',
  styleUrl: './notifications.css'
})
export class Notifications {
  protected state = inject(AppStateService);
  protected notifications = this.state.notifications;
  afficher = false;

  toggle() {
    this.afficher = !this.afficher;
  }
}
