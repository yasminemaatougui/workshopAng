import { Injectable, signal } from '@angular/core';

export interface Conference {
  id: number;
  titre: string;
  description: string;
  date: Date;
  lieu: string;
  maxParticipants: number;
  nbParticipants: number;
}

@Injectable({ providedIn: 'root' })
export class ConferenceService {
  conferences = signal<Conference[]>([
    {
      id: 1,
      titre: 'Angular 21 Conference',
      description: 'Découvrez les nouveautés Angular 21.',
      date: new Date('2027-11-15'),
      lieu: 'Tunis',
      maxParticipants: 50,
      nbParticipants: 25
    },
    {
      id: 2,
      titre: 'Signals Workshop',
      description: 'Atelier pratique sur les Signals Angular.',
      date: new Date('2027-11-30'),
      lieu: 'Ariana',
      maxParticipants: 30,
      nbParticipants: 24
    },
    {
      id: 3,
      titre: 'Web Conference',
      description: 'Conférence autour des technologies Web.',
      date: new Date('2027-11-20'),
      lieu: 'Sousse',
      maxParticipants: 20,
      nbParticipants: 20
    }
  ]);

  sInscrire(id: number): void {
    this.conferences.update(list =>
      list.map(c =>
        c.id === id && c.nbParticipants < c.maxParticipants
          ? { ...c, nbParticipants: c.nbParticipants + 1 }
          : c
      )
    );
  }

  placesRestantes(c: Conference): number {
    return c.maxParticipants - c.nbParticipants;
  }

  couleurBouton(c: Conference): string {
    const restantes = this.placesRestantes(c);
    if (restantes === 0) return 'btn-rouge';
    if (restantes < 10) return 'btn-orange';
    return 'btn-vert';
  }
}
