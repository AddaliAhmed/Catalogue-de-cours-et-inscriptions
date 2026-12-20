import { Component, Input, OnInit, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Cours, cours } from '../../donnees/cours';
import { Session } from '../../services/session';
import { nomComplet } from '../../validators/nom-complet';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-inscription',
  styleUrl: './inscription.css',
  templateUrl: './inscription.html',
})
export class Inscription {
  private session = inject(Session);

  @Input() id = '';
  confirmation = '';

  form = new FormGroup({
    nom: new FormControl('', [Validators.required, nomComplet]),
    email: new FormControl('', [Validators.required, Validators.email]),
    telephone: new FormControl('', [Validators.pattern(/^[0-9]{8}$/)]),
    niveau: new FormControl('', [Validators.required]),
    motivation: new FormControl('', [Validators.required, Validators.minLength(20)]),
    condition: new FormControl(false, [Validators.requiredTrue]),
  })

  get cours(): Cours | undefined {
    return cours.find(c => c.id === Number(this.id));
  }

  ngOnInit() {
    this.form.patchValue({ nom: this.session.nom() });
  }

  get nom() {return this.form.controls.nom;}
  get email() {return this.form.controls.email;}
  get telephone() {return this.form.controls.telephone;}
  get niveau() {return this.form.controls.niveau;}
  get motivation() {return this.form.controls.motivation;}
  get condition() {return this.form.controls.condition;}

  envoyer(){
    if (this.form.invalid){
      this.form.markAllAsTouched();
      return;
    }
    const {nom, email} = this.form.value;
    this.confirmation = `Merci ${nom} ! Votre insciption à ${this.cours?.titre} est enregistrée`+`Un message de confirmation sera envoyer sur ${email}`;
    console.log('Inscription: ', this.form.value);
    this.form.reset;
  }

}
