# Pokédex — Ionic + Angular

Aplicación móvil de tipo Pokédex desarrollada con **Ionic + Angular** y empaquetada para Android con **Capacitor**. Consume datos JSON de la [PokéAPI](https://pokeapi.co/) y permite explorar Pokémon, consultar tipos y armar un equipo propio que se guarda en el dispositivo.


## Integrantes

- VICTOR CARLOS BENITEZ RIVAROLA
- CARRERA: Ingeniería Informática
- CURSO: Cuarto curso
- ASIGNATURA: Programación VI

## Fuente de datos

- **API pública:** PokéAPI — <https://pokeapi.co/api/v2>
- **Formato:** JSON
- La URL base está definida en `src/environments/environment.ts` y `src/environments/environment.prod.ts`.
- Las propiedades que llegan en inglés se transforman a interfaces en español (`src/app/modelos/`).

## Tecnologías

| Herramienta | Versión |
|---|---|
| Angular (componentes standalone) | 22.3.0 |
| Ionic Framework (`@ionic/angular`) | 9.0.14 |
| Capacitor (`core`, `cli`, `android`) | 8.6.3 |
| `@capacitor/preferences` | 8.x |
| Node.js | 26 (LTS) |

`HttpClient` se configura con `provideHttpClient(withFetch())` y las respuestas se convierten con `firstValueFrom`. No se usan librerías ni métodos deprecados.

## Funcionalidades

### Pestaña Pokémon
- Cuadrícula de Pokémon con foto y número de la Pokédex.
- Carga progresiva de 20 en 20 mediante scroll infinito.
- Ficha de detalle en ventana modal: tipos, altura, peso, habilidades y estadísticas base con barras.
- Botón para agregar el Pokémon al equipo.

### Pestaña Tipos
- Los 18 tipos con colores propios.
- Al elegir un tipo: contra qué tipos es fuerte, contra cuáles es débil y qué Pokémon lo tienen.

### Pestaña Mi equipo
- Equipo de hasta 6 Pokémon, guardado en el dispositivo (sigue ahí al cerrar la app).
- Contador de cupo con barra de progreso.
- Confirmación antes de quitar un Pokémon.

### Estados de carga y error
- Indicador de carga (`ion-spinner` y `ion-progress-bar`) en todas las pantallas que consultan datos.
- Mensaje de error con botón **Reintentar** y alertas (`ion-alert`) cuando falla una carga.

## Componentes de Ionic utilizados

`ion-tabs`, `ion-tab-bar`, `ion-tab-button`, `ion-grid`, `ion-row`, `ion-col`, `ion-card`, `ion-avatar`, `ion-badge`, `ion-chip`, `ion-segment`, `ion-segment-button`, `ion-list`, `ion-item`, `ion-infinite-scroll`, `ion-modal`, `ion-alert`, `ion-progress-bar`, `ion-spinner`, `ion-button`, `ion-icon`.

## Estructura del proyecto

```
src/
├── app/
│   ├── componentes/
│   │   └── detalle-pokemon/     # ficha de detalle (se abre en modal)
│   ├── modelos/                 # interfaces en español y respuestas tipadas de la API
│   ├── paginas/
│   │   ├── pestanas/            # barra de pestañas y rutas
│   │   ├── pokemon/             # pestaña Pokémon
│   │   ├── tipos/               # pestaña Tipos
│   │   └── mi-equipo/           # pestaña Mi equipo
│   ├── servicios/
│   │   ├── pokeapi.servicio.ts  # consumo de la PokéAPI
│   │   └── equipo.servicio.ts   # equipo guardado en el dispositivo
│   └── utilidades/              # traducciones, colores y formato
├── environments/                # URL base de la API (desarrollo y producción)
└── theme/                       # tema Pokédex (colores y estilos globales)
android/                         # proyecto nativo generado por Capacitor
```

## Cómo ejecutarlo

### Requisitos
- Node.js 26 (LTS) y npm
- Git
- Ionic CLI: `npm install -g @ionic/cli`
- Para el APK: Android Studio (2025.2.1 o superior) con Android SDK Platform 36

### Ejecutar en el navegador

```bash
git clone https://github.com/Vbenitez1/Pokedex.git
cd pokedex
npm install
ionic serve
```

### Compilar la versión de producción

```bash
npm run build
```

### Generar el APK de depuración

```bash
npm run build
npx cap sync android
cd android
./gradlew assembleDebug      # en Windows: .\gradlew.bat assembleDebug
```

El archivo queda en `android/app/build/outputs/apk/debug/app-debug.apk`.
También se puede abrir el proyecto con `npx cap open android` y generarlo desde Android Studio (**Build → Generate APKs**).

## Descargar el APK

El instalador `app-debug.apk` está disponible en la sección **Releases** del repositorio:
[(https://github.com/Vbenitez1/Pokedex/releases/tag/v1.0.0)]

Para instalarlo, copia el archivo al celular Android y ábrelo (puede pedir permiso para instalar apps de esta fuente).

## Capturas de pantalla

| Pokémon | Detalle | Tipos | Mi equipo |
|---|---|---|---|
| ![Pokémon](capturas/pokemon.jpg) | ![Detalle](capturas/detalle.jpg) | ![Tipos](capturas/tipos.jpg) | ![Mi equipo](capturas/mi-equipo.jpg) |

## Uso de inteligencia artificial

El uso de IA durante el desarrollo está declarado en detalle en [IA.md](IA.md).

## Créditos

- Datos: [PokéAPI](https://pokeapi.co/).
- Imágenes: repositorio de sprites de la PokéAPI.
- Pokémon y sus nombres son marcas registradas de Nintendo, Game Freak y Creatures Inc. Este proyecto es exclusivamente educativo y sin fines de lucro.
