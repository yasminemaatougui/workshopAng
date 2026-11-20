import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Navbar } from './navbar/navbar';
import { Notifications } from './notifications/notifications';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Navbar, Notifications, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
