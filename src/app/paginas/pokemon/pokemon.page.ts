import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, } from '@ionic/angular';

@Component({
  selector: 'app-pokemon',
  templateUrl: 'pokemon.page.html',
  styleUrls: ['pokemon.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent],
})
export class PokemonPage {}