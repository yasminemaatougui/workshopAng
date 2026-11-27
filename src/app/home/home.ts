import { Component } from '@angular/core';
import { Profile } from '../profile/profile';
import { Friends } from '../friends/friends';
import { ConferenceList } from '../conference-list/conference-list';

@Component({
  selector: 'app-home',
  imports: [Profile, Friends, ConferenceList],
  template: `
    <app-profile></app-profile>
    <app-friends></app-friends>
    <app-conference-list></app-conference-list>
  `
})
export class Home {}
