import { Component, Output, EventEmitter, inject } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { FiltreCoursPipe } from '../../pipes/filtre-cours-pipe';
import { TriCoursPipe } from '../../pipes/tri-cours-pipe';
import { UpperCasePipe } from '@angular/common';
import { Cours } from '../../donnees/cours';
import { Catalogue } from '../../services/catalogue';

@Component({
  imports: [RouterLink, UpperCasePipe, FiltreCoursPipe, TriCoursPipe, FormsModule],
  selector: 'app-liste-cours',
  styleUrl: './liste-cours.css',
  templateUrl: './liste-cours.html',
})
export class ListeCours {

  private catalogue = inject(Catalogue);
  cours: Cours[] = this.catalogue.lister();

  recherche = '';
  tri: 'asc' | 'desc' = 'asc';

  @Output() coursSelectionne = new EventEmitter<Cours>();
  coursActif : Cours | null = null;



  selectionner(c: Cours){
    this.coursActif = c;
    this.coursSelectionne.emit(c);
  }

}

