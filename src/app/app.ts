import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Headbar } from "./components/headbar/headbar";
import { Searchbar } from './components/searchbar/searchbar';
import { Movielist } from "./components/movielist/movielist";
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Headbar, Searchbar, Movielist],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('cinema');
}
