import { Pipe, PipeTransform } from '@angular/core';
import { Cours, cours } from '../donnees/cours';

@Pipe({name: 'filtreCours',})

export class FiltreCoursPipe implements PipeTransform {
  transform(cours: Cours[], recherche: string): Cours[] {
    if (!recherche) return cours;
    const q = recherche.toLowerCase();
    return cours.filter(c => c.titre.toLowerCase().includes(q));
  }

}
