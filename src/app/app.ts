import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Header} from './header/header';
import {NavigationMenu} from './navigation-menu/navigation-menu';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, NavigationMenu],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
}
