import { Component, Input } from '@angular/core';
import { UpperCasePipe, DatePipe } from '@angular/common';
import { Conference } from '../conference-list/conference-list';

@Component({
  selector: 'app-conference-details',
  imports: [UpperCasePipe, DatePipe],
  templateUrl: './conference-details.html',
  styleUrl: './conference-details.css',
})
export class ConferenceDetails {
  @Input() conference: Conference | null = null;
}
