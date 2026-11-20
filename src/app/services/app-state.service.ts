import { Injectable, signal } from '@angular/core';
import { Conference } from '../conference-list/conference-list';

@Injectable({ providedIn: 'root' })
export class AppStateService {
  user = { nom: 'Ahmed', email: 'Ahmed@esprit.tn' };
  friends = signal([
    { name: 'Sami' },
    { name: 'Sarra' },
    { name: 'Amine' }
  ]);
  notifications = signal([
    'Une nouvelle conférence est disponible.',
    'Sami vous a envoyé une invitation.'
  ]);
  selectedConference: Conference | null = null;
  invitationMessage = '';
}
