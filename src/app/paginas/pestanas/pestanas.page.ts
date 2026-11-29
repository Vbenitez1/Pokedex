import { Component, EnvironmentInjector, inject } from '@angular/core';
import { IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel, } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { paw, flame, people } from 'ionicons/icons';

@Component({
  selector: 'app-pestanas',
  templateUrl: 'pestanas.page.html',
  styleUrls: ['pestanas.page.scss'],
  imports: [IonTabs, IonTabBar, IonTabButton, IonIcon, IonLabel],
})
export class PestanasPage {
  public inyectorEntorno = inject(EnvironmentInjector);
  constructor() { addIcons({ paw, flame, people }); }
}