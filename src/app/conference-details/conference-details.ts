import { Component, Input, inject } from '@angular/core';
import { UpperCasePipe, DatePipe } from '@angular/common';
import { Conference } from '../services/conference.service';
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
}
