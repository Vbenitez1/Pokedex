import { Component, OnInit, signal } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonGrid, IonRow, IonCol, IonCard, IonAvatar, IonBadge, IonSpinner, IonButton, IonIcon, IonInfiniteScroll, IonInfiniteScrollContent, IonAlert, IonModal, } from '@ionic/angular';
import type { InfiniteScrollCustomEvent } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { alertCircleOutline, refreshOutline } from 'ionicons/icons';
import { PokeApiServicio } from '../../servicios/pokeapi.servicio';
import { PokemonResumen } from '../../modelos/pokemon.modelo';
import { DetallePokemonComponente } from '../../componentes/detalle-pokemon/detalle-pokemon.componente';

const TAMANO_PAGINA = 20;

@Component({
  selector: 'app-pokemon',
  templateUrl: 'pokemon.page.html',
  styleUrls: ['pokemon.page.scss'],
  imports: [ IonHeader, IonToolbar, IonTitle, IonContent, IonGrid, IonRow, IonCol, IonCard, IonAvatar, IonBadge, IonSpinner, IonButton, IonIcon, IonInfiniteScroll, IonInfiniteScrollContent, IonAlert, IonModal, DetallePokemonComponente, ],
})
export class PokemonPage implements OnInit {
  listaPokemon = signal<PokemonResumen[]>([]);
  cargandoInicial = signal(true);
  hayError = signal(false);
  alertaAbierta = signal(false);
  hayMas = signal(true);
  detalleAbierto = signal(false);
  idSeleccionado = signal(0);
  botonesAlerta = ['Aceptar'];
  private desplazamiento = 0;
  constructor(private pokeApi: PokeApiServicio) {
    addIcons({ alertCircleOutline, refreshOutline });
  }
  async ngOnInit() {
    await this.cargarPagina();
  }
  async cargarPagina(evento?: InfiniteScrollCustomEvent) {
    try {
      const pagina = await this.pokeApi.obtenerPaginaPokemon(TAMANO_PAGINA, this.desplazamiento);
      this.listaPokemon.update((actual) => [...actual, ...pagina.resultados]);
      this.desplazamiento += TAMANO_PAGINA;
      this.hayMas.set(pagina.hayMas);
      this.hayError.set(false);
    } catch {
      if (this.listaPokemon().length === 0) {
        this.hayError.set(true);
      } else {
        this.alertaAbierta.set(true);
      }
    } finally {
      this.cargandoInicial.set(false);
      evento?.target.complete();
    }
  }
  async reintentar() {
    this.hayError.set(false);
    this.cargandoInicial.set(true);
    await this.cargarPagina();
  }
  async alLlegarAlFinal(evento: InfiniteScrollCustomEvent) {
    await this.cargarPagina(evento);
  }
  abrirDetalle(pokemon: PokemonResumen) {
    this.idSeleccionado.set(pokemon.id);
    this.detalleAbierto.set(true);
  }
  cerrarDetalle() {
    this.detalleAbierto.set(false);
  }
  formatearNumero(id: number): string {
    return '#' + id.toString().padStart(3, '0');
  }
}