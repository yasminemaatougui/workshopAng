import { Component, inject } from '@angular/core';
import { ConferenceService } from '../services/conference.service';
import { BookingService } from '../services/booking.service';
import { ConferenceDetails } from '../conference-details/conference-details';
import { Conference } from '../services/conference.service';

@Component({
  selector: 'app-conference-list',
  imports: [ConferenceDetails],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css'
})
export class ConferenceList {
  protected conferenceService = inject(ConferenceService);
  protected bookingService = inject(BookingService);

  selectedConference: Conference | null = null;

  selectConference(conference: Conference): void {
    this.selectedConference = conference;
  }
}
