import { Component, inject } from '@angular/core';
import { AppStateService } from '../services/app-state.service';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  protected state = inject(AppStateService);
  protected notifications = this.state.notifications;
  afficher = false;

  toggle() {
    this.afficher = !this.afficher;
  }
}
