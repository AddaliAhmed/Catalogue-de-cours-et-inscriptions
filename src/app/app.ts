import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EnTete } from './composants/en-tete/en-tete';
import { ListeCours } from './composants/liste-cours/liste-cours';
import { Cours } from './composants/liste-cours/liste-cours';
import { PiedPage } from './composants/pied-page/pied-page';
import { DetailCours } from './composants/detail-cours/detail-cours';

@Component({
  imports: [RouterOutlet, EnTete, ListeCours, DetailCours, PiedPage],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Tp');
  coursSelectionne: Cours | null = null;
  onSelectionCours(c: Cours){
    this.coursSelectionne = c;
  }
}
