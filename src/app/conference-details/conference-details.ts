import { Component, Input, inject } from '@angular/core';
import { UpperCasePipe, DatePipe } from '@angular/common';
import { Conference, ConferenceService } from '../services/conference.service';
import { BookingService } from '../services/booking.service';

@Component({
  selector: 'app-conference-details',
  imports: [UpperCasePipe, DatePipe],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css',
})
export class ConferenceDetails {
  @Input() conference: Conference | null = null;
  protected bookingService = inject(BookingService);
  protected conferenceService = inject(ConferenceService);

  sInscrire(id: number): void {
    this.conferenceService.sInscrire(id);
    this.bookingService.book(id);
  }
}
