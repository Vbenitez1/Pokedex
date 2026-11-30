import { Component, OnInit, input, output, signal } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonIcon, IonContent, IonAvatar, IonBadge, IonChip, IonLabel, IonProgressBar, IonSpinner, IonAlert, } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { addCircleOutline, alertCircleOutline, checkmarkCircleOutline, closeOutline, refreshOutline, } from 'ionicons/icons';
import { PokeApiServicio } from '../../servicios/pokeapi.servicio';
import { EquipoServicio, MAXIMO_EQUIPO } from '../../servicios/equipo.servicio';
import { PokemonDetalle } from '../../modelos/pokemon.modelo';
import { colorTipo } from '../../utilidades/colores-tipos.utilidad';
import { formatearNumeroPokedex } from '../../utilidades/formato.utilidad';

@Component({
  selector: 'app-detalle-pokemon',
  templateUrl: 'detalle-pokemon.componente.html',
  styleUrls: ['detalle-pokemon.componente.scss'],
  imports: [ IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonIcon, IonContent, IonAvatar, IonBadge, IonChip, IonLabel, IonProgressBar, IonSpinner, IonAlert, ],
})
export class DetallePokemonComponente implements OnInit {
  idPokemon = input.required<number>();
  cerrar = output<void>();
  pokemon = signal<PokemonDetalle | null>(null);
  cargando = signal(true);
  hayError = signal(false);
  alertaEquipoLleno = signal(false);
  botonesAlerta = ['Aceptar'];
  readonly colorTipo = colorTipo;
  readonly formatearNumeroPokedex = formatearNumeroPokedex;
  readonly maximoEquipo = MAXIMO_EQUIPO;
  readonly valorMaximoEstadistica = 255;
  constructor(
    private pokeApi: PokeApiServicio,
    protected equipoServicio: EquipoServicio,
  ) {
    addIcons({ addCircleOutline, alertCircleOutline, checkmarkCircleOutline, closeOutline, refreshOutline });
  }
  async ngOnInit() {
    await Promise.all([this.equipoServicio.cargar(), this.cargarDetalle()]);
  }
  async cargarDetalle() {
    this.cargando.set(true);
    this.hayError.set(false);
    try {
      this.pokemon.set(await this.pokeApi.obtenerDetallePokemon(this.idPokemon()));
    } catch {
      this.hayError.set(true);
    } finally {
      this.cargando.set(false);
    }
  }
  async agregarAlEquipo() {
    const p = this.pokemon();
    if (!p) {
      return;
    }
    const resultado = await this.equipoServicio.agregar({
      id: p.id,
      nombre: p.nombre,
      imagenUrl: p.imagenUrl,
    });
    if (resultado === 'lleno') {
      this.alertaEquipoLleno.set(true);
    }
  }
}