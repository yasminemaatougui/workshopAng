import { Injectable, signal } from '@angular/core';

export interface Conference {
  id: number;
  titre: string;
  description: string;
  date: string;
  lieu: string;
  placesRestantes: number;
}

@Injectable({ providedIn: 'root' })
export class ConferenceService {
  conferences = signal<Conference[]>([
    {
      id: 1,
      titre: 'Angular 21 Conference',
      description: 'Découvrez les nouveautés Angular 21.',
      date: '15/11/2027',
      lieu: 'Tunis',
      placesRestantes: 25
    },
    {
      id: 2,
      titre: 'Signals Workshop',
      description: 'Atelier pratique sur les Signals Angular.',
      date: '30/11/2027',
      lieu: 'Ariana',
      placesRestantes: 6
    },
    {
      id: 3,
      titre: 'Web Conference',
      description: 'Conférence autour des technologies Web.',
      date: '20/11/2027',
      lieu: 'Sousse',
      placesRestantes: 0
    }
  ]);
}
