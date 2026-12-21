import { Component, signal, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { EnTete } from './composants/en-tete/en-tete';
import { ListeCours } from './composants/liste-cours/liste-cours';
import { Cours } from './donnees/cours';
import { PiedPage } from './composants/pied-page/pied-page';
import { DetailCours } from './composants/detail-cours/detail-cours';
import { Session } from './services/session';
import { Inscriptions } from './services/inscriptions';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive, EnTete, PiedPage, ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Tp');

  session = inject(Session);
  private router = inject(Router);
  inscriptions = inject(Inscriptions);

  deconnecter(){
    this.session.deconnecter();
    this.router.navigateByUrl('/');
  }
}
