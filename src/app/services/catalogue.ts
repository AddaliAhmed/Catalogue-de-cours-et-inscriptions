import { Injectable } from '@angular/core';
import { Cours, cours } from '../donnees/cours';

@Injectable({ providedIn: 'root' })
export class Catalogue {
  lister(): Cours[]{
    return cours;
  }

  trouver(id: Number): Cours | undefined{
    return cours.find(c => c.id === id);
  }
}
