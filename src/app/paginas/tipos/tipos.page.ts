import { Component, OnInit, signal } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonChip, IonLabel, IonSpinner, IonButton, IonIcon, IonProgressBar, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonSegment, IonSegmentButton, IonList, IonItem, IonAvatar, IonBadge, IonAlert, } from '@ionic/angular';
import type { SegmentCustomEvent } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { alertCircleOutline, refreshOutline } from 'ionicons/icons';
import { PokeApiServicio } from '../../servicios/pokeapi.servicio';
import { TipoDetalle, TipoPokemon } from '../../modelos/tipo.modelo';
import { colorTipo } from '../../utilidades/colores-tipos.utilidad';

type SeccionTipo = 'fuerte' | 'debil' | 'pokemon';

@Component({
  selector: 'app-tipos',
  templateUrl: 'tipos.page.html',
  styleUrls: ['tipos.page.scss'],
  imports: [ IonHeader, IonToolbar, IonTitle, IonContent, IonChip, IonLabel, IonSpinner, IonButton, IonIcon, IonProgressBar, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonSegment, IonSegmentButton, IonList, IonItem, IonAvatar, IonBadge, IonAlert,  ],
})
export class TiposPage implements OnInit {
  listaTipos = signal<TipoPokemon[]>([]);
  cargandoLista = signal(true);
  hayError = signal(false);
  tipoSeleccionado = signal<TipoPokemon | null>(null);
  detalle = signal<TipoDetalle | null>(null);
  cargandoDetalle = signal(false);
  seccion = signal<SeccionTipo>('fuerte');
  alertaAbierta = signal(false);
  botonesAlerta = ['Aceptar'];

  readonly colorTipo = colorTipo;

  constructor(private pokeApi: PokeApiServicio) {
    addIcons({ alertCircleOutline, refreshOutline });
  }
  async ngOnInit() {
    await this.cargarTipos();
  }
  async cargarTipos() {
    this.cargandoLista.set(true);
    this.hayError.set(false);
    try {
      this.listaTipos.set(await this.pokeApi.obtenerTipos());
    } catch {
      this.hayError.set(true);
    } finally {
      this.cargandoLista.set(false);
    }
  }
  async seleccionarTipo(tipo: TipoPokemon) {
    if (this.tipoSeleccionado()?.clave === tipo.clave) {
      return;
    }
    this.tipoSeleccionado.set(tipo);
    this.seccion.set('fuerte');
    this.detalle.set(null);
    this.cargandoDetalle.set(true);
    const sigueVigente = () => this.tipoSeleccionado()?.clave === tipo.clave;
    try {
      const datos = await this.pokeApi.obtenerDetalleTipo(tipo.clave);
      if (sigueVigente()) {
        this.detalle.set(datos);
        this.cargandoDetalle.set(false);
      }
    } catch {
      if (sigueVigente()) {
        this.cargandoDetalle.set(false);
        this.tipoSeleccionado.set(null);
        this.alertaAbierta.set(true);
      }
    }
  }
  cambiarSeccion(evento: SegmentCustomEvent) {
    const valor = evento.detail.value;
    if (valor === 'fuerte' || valor === 'debil' || valor === 'pokemon') {
      this.seccion.set(valor);
    }
  }
  formatearNumero(id: number): string {
    return '#' + id.toString().padStart(3, '0');
  }
}