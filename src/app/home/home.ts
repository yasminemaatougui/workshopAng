import { Component } from '@angular/core';
import { Profile } from '../profile/profile';
import { Friends } from '../friends/friends';

@Component({
  selector: 'app-home',
  imports: [Profile, Friends],
  template: `
    <app-profile></app-profile>
    <app-friends></app-friends>
  `
})
export class Home {}
