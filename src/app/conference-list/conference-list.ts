import { Component, Output, EventEmitter } from '@angular/core';
import { ConferenceDetails } from '../conference-details/conference-details';

export interface Conference {
  id: number;
  titre: string;
  description: string;
  date: string;
  lieu: string;
  placesRestantes: number;
}

@Component({
  selector: 'app-conference-list',
  imports: [ConferenceDetails],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css'
})
export class ConferenceList {

  conferences: Conference[] = [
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
  ];

  selectedConference: Conference | null = null;

  @Output() conferenceSelected = new EventEmitter<Conference>();

  selectConference(conference: Conference) {
    this.selectedConference = conference;
    this.conferenceSelected.emit(conference);
  }
}
