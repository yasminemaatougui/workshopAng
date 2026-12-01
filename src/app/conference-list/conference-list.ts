import { Component, inject } from '@angular/core';
import { UpperCasePipe, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConferenceDetails } from '../conference-details/conference-details';
import { ConferenceService, Conference } from '../services/conference.service';
import { BookingService } from '../services/booking.service';

@Component({
  selector: 'app-conference-list',
  imports: [ConferenceDetails, UpperCasePipe, DatePipe, FormsModule],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css'
})
export class ConferenceList {
  protected conferenceService = inject(ConferenceService);
  protected bookingService = inject(BookingService);

  recherche = '';
  selectedConferenceId: number | null = null;

  get selectedConference(): Conference | null {
    return this.conferenceService.conferences().find(c => c.id === this.selectedConferenceId) ?? null;
  }

  get conferencesFiltered(): Conference[] {
    return this.conferenceService.conferences().filter(c =>
      c.titre.toLowerCase().includes(this.recherche.toLowerCase())
    );
  }

  sInscrire(conference: Conference, event: Event): void {
    event.stopPropagation();
    this.conferenceService.sInscrire(conference.id);
    this.bookingService.book(conference.id);
  }

  selectConference(conference: Conference): void {
    this.selectedConferenceId = conference.id;
  }
}
