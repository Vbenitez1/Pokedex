import { Component, OnInit, signal } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonAvatar, IonLabel, IonButton, IonIcon, IonBadge, IonProgressBar, IonAlert, } from '@ionic/angular';
import type { AlertButton } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { peopleOutline, trashOutline } from 'ionicons/icons';
import { EquipoServicio, MAXIMO_EQUIPO } from '../../servicios/equipo.servicio';
import { PokemonResumen } from '../../modelos/pokemon.modelo';
import { formatearNumeroPokedex } from '../../utilidades/formato.utilidad';

@Component({
  selector: 'app-mi-equipo',
  templateUrl: 'mi-equipo.page.html',
  styleUrls: ['mi-equipo.page.scss'],
  imports: [ IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonAvatar, IonLabel, IonButton, IonIcon, IonBadge, IonProgressBar, IonAlert, ],
})
export class MiEquipoPage implements OnInit {
  alertaQuitarAbierta = signal(false);
  pokemonPorQuitar = signal<PokemonResumen | null>(null);
  readonly maximo = MAXIMO_EQUIPO;
  readonly formatearNumeroPokedex = formatearNumeroPokedex;
  botonesConfirmacion: AlertButton[] = [
    { text: 'Cancelar', role: 'cancel' },
    { text: 'Quitar', role: 'destructive', handler: () => this.confirmarQuitar() },
  ];
  constructor(protected equipoServicio: EquipoServicio) {
    addIcons({ peopleOutline, trashOutline });
  }
  async ngOnInit() {
    await this.equipoServicio.cargar();
  }
  pedirConfirmacion(pokemon: PokemonResumen) {
    this.pokemonPorQuitar.set(pokemon);
    this.alertaQuitarAbierta.set(true);
  }
  async confirmarQuitar() {
    const pokemon = this.pokemonPorQuitar();
    if (pokemon) {
      await this.equipoServicio.quitar(pokemon.id);
    }
  }
}