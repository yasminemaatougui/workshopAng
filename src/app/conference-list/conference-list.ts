import { Component } from '@angular/core';
import { UpperCasePipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConferenceDetails } from '../conference-details/conference-details';

export interface Conference {
  id: number;
  titre: string;
  description: string;
  date: Date;
  lieu: string;
  maxParticipants: number;
  nbParticipants: number;
}

@Component({
  selector: 'app-conference-list',
  imports: [ConferenceDetails, UpperCasePipe, DatePipe, FormsModule],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css'
})
export class ConferenceList {

  recherche = '';

  conferences: Conference[] = [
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
  ];

  selectedConference: Conference | null = null;

  get conferencesFiltered(): Conference[] {
    return this.conferences.filter(c =>
      c.titre.toLowerCase().includes(this.recherche.toLowerCase())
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

  sInscrire(conference: Conference): void {
    if (conference.nbParticipants < conference.maxParticipants) {
      conference.nbParticipants++;
    }
  }

  selectConference(conference: Conference): void {
    this.selectedConference = conference;
  }
}
