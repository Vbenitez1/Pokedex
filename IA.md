# Declaración de uso de inteligencia artificial (IA)

**Proyecto:** Pokédex — Ionic + Angular

Este documento describe cómo se utilizó la inteligencia artificial durante el desarrollo del proyecto, qué partes recibieron asistencia, cuáles fueron desarrolladas por el usuario y qué modificaciones se realizaron después de revisar y probar las sugerencias.

La declaración distingue entre las actividades realizadas por el usuario y las afirmaciones que requieren evidencia adicional. El uso de IA se reconoce como una herramienta de apoyo y no como sustituto de la comprensión del código.

## 1. Herramienta utilizada

- **Herramienta:** Claude (Anthropic).
- **Modalidad de uso:** interfaz web de chat (`claude.ai`), dentro de un proyecto de conversación al que se adjuntó el archivo de especificaciones de la cátedra.
- **Finalidad:** asistencia de programación y consulta técnica durante distintas etapas, desde la organización inicial hasta la documentación y la preparación del empaquetado Android.

La herramienta se utilizó para solicitar ejemplos, explicaciones, alternativas de implementación y sugerencias de corrección. El usuario revisó y adaptó las respuestas antes de incorporarlas al proyecto.

## 2. Tecnologías y herramientas utilizadas

- **Ionic CLI:** creación y estructura inicial del proyecto.
- **Ionic + Angular:** desarrollo de las vistas, rutas, pestañas y ficha de detalle.
- **Angular:** flujo de control integrado mediante `@for` y `@if`.
- **`provideHttpClient(withFetch())`:** configuración de las solicitudes HTTP en el arranque de la aplicación.
- **`firstValueFrom`:** conversión de los observables HTTP a promesas para trabajar con `async/await`.
- **PokéAPI:** fuente pública de datos de Pokémon.
- **`@capacitor/preferences`:** persistencia local de los integrantes del usuario Pokémon.
- **`@capacitor/android`:** integración de la plataforma Android.
- **SCSS:** estilos y tema visual, incluido `src/theme/pokedex.scss`.
- **Android Studio:** herramienta utilizada para trabajar con el proyecto Android y generar el APK.
- **Git y GitHub:** control de versiones y publicación del repositorio.
- **Windows / PowerShell:** entorno de desarrollo declarado por el usuario.

La URL base de PokéAPI se configura en los archivos de entorno de Angular (`src/environments/environment.ts` y `src/environments/environment.prod.ts`).

## 3. Prompts principales y aplicación de las respuestas

Los siguientes prompts resumen las consultas principales realizadas durante el desarrollo. No representan necesariamente transcripciones literales completas de las conversaciones.

| N.º | Prompt o consulta (resumen) | Resultado y aplicación en el proyecto |
|---|---|---|
| 1 | “Genera un archivo de utilidades en español con el diccionario de traducción de tipos de Pokémon, colores asociados por tipo y formato de medidas”. | Se utilizó como punto de partida para los diccionarios estáticos, las paletas de colores y funciones auxiliares ubicadas en `src/app/utilidades/`. El usuario revisó los textos y la consistencia de los valores. |
| 2 | “Genera las reglas CSS/SCSS para el tema visual de la Pokédex y ajusta el selector `:host` de la ficha de detalle dentro del modal”. | Se aplicaron sugerencias en `src/theme/pokedex.scss` y en los estilos relacionados con el componente de detalle. Después de las pruebas visuales se ajustó la altura de la ficha mediante reglas asociadas a `:host`. |
| 3 | “Ayúdame con la lógica asíncrona para consultar los endpoints de la PokéAPI usando `provideHttpClient(withFetch())` y `firstValueFrom`”. | Se consultaron alternativas para realizar las peticiones HTTP. La implementación final utiliza `provideHttpClient(withFetch())` y `firstValueFrom`, en lugar de basarse en `.toPromise()`. El usuario adaptó la propuesta a la estructura de sus servicios y páginas. |
| 4 | “¿Cómo estructurar la persistencia local del usuario Pokémon usando `@capacitor/preferences`?”. | Se utilizó la respuesta como referencia para integrar `@capacitor/preferences` en `usuario.servicio.ts`, guardar y recuperar los integrantes seleccionados y mantener el estado del usuario en la aplicación. |
| 5 | “Verifica la compatibilidad de versiones en Windows (PowerShell) y cómo corregir el recorte visual de la ficha de detalle reportado en una captura”. | Se consultaron comandos de diagnóstico de dependencias y alternativas de corrección visual. El usuario realizó ajustes de estilos en la ficha modal. Las comprobaciones de versiones y seguridad deben entenderse como realizadas únicamente en la medida en que se disponga de sus resultados de consola. |
| 6 | “Indica los comandos para empaquetar una aplicación Ionic Angular con `@capacitor/android` y abrirla en Android Studio sin utilizar Cordova”. | Se consultaron comandos de Capacitor, entre ellos `npx cap add android` y `npx cap sync`, como referencia para preparar la plataforma Android. |

## 4. Distribución del desarrollo: asistencia de IA y trabajo del usuario

| Archivo o carpeta | Participación declarada | Detalle |
|---|---|---|
| `src/theme/pokedex.scss` y estilos `.scss` | **Asistencia de IA** | La IA generó propuestas para el tema visual, estilos y contenedores. El usuario revisó su aplicación y realizó ajustes después de detectar un problema de altura en la ficha de detalle del modal. |
| `src/app/utilidades/*` | **Asistencia de IA con revisión del usuario** | La IA ayudó a generar diccionarios de traducción de tipos, colores asociados y funciones de formato. El usuario revisó manualmente los textos y valores para mantener la consistencia en español. |
| `src/app/servicios/pokeapi.servicio.ts` | **Desarrollo mixto (usuario + IA)** | El usuario organizó el servicio, su disponibilidad mediante `providedIn: 'root'` y la lectura de la URL desde los environments. La IA se consultó como apoyo para las peticiones HTTP y el uso de `firstValueFrom`. El usuario adaptó la implementación a las necesidades de la aplicación. |
| `src/app/servicios/usuario.servicio.ts` | **Desarrollo mixto (usuario + IA)** | El usuario desarrolló la estructura del servicio y la gestión del usuario Pokémon. La IA se utilizó como referencia para la persistencia con `@capacitor/preferences`. En la revisión del código se observó que el bloque `catch` de la operación de guardado está vacío; por ello, no debe afirmarse que todos los errores de persistencia se comunican actualmente al usuario. Se recomienda corregir este punto. |
| `src/app/paginas/**/*.ts` y componente `detalle-pokemon` | **Desarrollo mixto (usuario + IA)** | El usuario desarrolló la lógica de las páginas, el ciclo de vida `ngOnInit`, la navegación y los estados de la interfaz. Se solicitó apoyo puntual para estructurar el filtrado por tipos y la apertura de la ficha de detalle. |
| Plantillas HTML de las páginas y pestañas | **Desarrollo declarado como propio** | El usuario declara haber realizado la maquetación de las tres pestañas —Pokémon, Tipos y Mi usuario— y de la ficha de detalle. Se utilizaron componentes Ionic, bindings y el flujo de control `@for` y `@if`. |
| `src/app/modelos/*.ts` | **Desarrollo declarado como propio** | El usuario declara haber definido las interfaces TypeScript utilizadas para representar y tipar los datos consumidos desde PokéAPI. |
| `src/environments/*.ts` | **Desarrollo declarado como propio** | Configuración de la URL base de PokéAPI en los archivos de entorno de desarrollo y producción. |
| `src/main.ts` | **Desarrollo propio con consulta técnica puntual** | Configuración de `provideHttpClient(withFetch())` en el arranque de la aplicación, con consulta de documentación y alternativas técnicas. |
| `capacitor.config.ts` | **Desarrollo propio con consulta técnica puntual** | Configuración del proyecto Capacitor y sus parámetros de integración nativa. |
| `android/` y `package-lock.json` | **Generación mediante herramientas** | La carpeta de plataforma Android se genera mediante Capacitor CLI. `package-lock.json` es generado y actualizado por npm. Estos archivos no se consideran código funcional escrito manualmente por el usuario. |

## 5. Trabajo realizado por el usuario

- Crear y configurar el proyecto Ionic + Angular en Windows utilizando PowerShell.
- Organizar el código en carpetas para modelos, servicios, utilidades, páginas y componentes.
- Configurar las tres pestañas de la aplicación: **Pokémon**, **Tipos** y **Mi usuario**, con sus respectivas rutas e iconos.
- Desarrollar las plantillas de las páginas y la ficha modal de detalle.
- Implementar la presentación dinámica de datos mediante el flujo de control `@for` y `@if` de Angular.
- Definir los modelos TypeScript utilizados para representar los datos de la PokéAPI.
- Configurar el consumo HTTP mediante `provideHttpClient(withFetch())` y utilizar `firstValueFrom` en las operaciones correspondientes.
- Integrar la persistencia local del usuario Pokémon mediante `@capacitor/preferences`.
- Implementar estados de carga, mensajes de error y mecanismos de reintento en las vistas que consumen datos.
- Realizar pruebas funcionales en navegador, incluida la simulación de falta de conexión, según lo declarado por el usuario.
- Revisar y corregir aspectos visuales de la ficha de detalle dentro del modal.
- Gestionar el código mediante Git y GitHub, utilizando commits para registrar avances.
- Preparar la plataforma Android mediante Capacitor y trabajar con ella desde Android Studio.

## 6. Decisiones y correcciones realizadas durante el desarrollo

- Se utilizó el flujo de control `@for` y `@if` de Angular en las plantillas.
- Se configuró `provideHttpClient(withFetch())` para las solicitudes HTTP.
- Se utilizó `firstValueFrom` para consumir las respuestas HTTP mediante `async/await`.
- Se centralizó la URL base de PokéAPI en los archivos de environments.
- Se integró `@capacitor/preferences` para conservar localmente el usuario Pokémon.
- Se ajustaron estilos del componente de detalle para corregir un problema visual de altura dentro del modal.

**Aspecto pendiente identificado en la revisión:** el método de guardado de `usuario.servicio.ts` contiene un `catch` vacío. Esto debe corregirse para registrar o comunicar los errores de persistencia. La declaración no presenta ese manejo como una funcionalidad ya resuelta.

## 7. Verificaciones y evidencias

| Verificación declarada | Evidencia recomendable para acompañar la entrega |
|---|---|
| Revisión de dependencias mediante `npm ls` | Salida de consola o registro de la ejecución. |
| Auditoría de dependencias mediante `npm audit` | Salida completa de `npm audit` correspondiente a la versión entregada. No se afirma aquí que el resultado sea necesariamente cero vulnerabilidades sin adjuntar esa salida. |
| Compilación de la aplicación web | Salida satisfactoria de `npm run build` en un entorno con una versión de Node.js compatible con el proyecto. |
| Pruebas funcionales y simulación de desconexión | Capturas o breve registro que muestre los estados de carga, error y reintento. |
| Pruebas en dos dispositivos Android reales | Fotografías, capturas o demostración de la aplicación ejecutándose en los dispositivos. |
| Generación del APK con Android Studio | Archivo APK publicado o adjunto a la entrega, junto con la evidencia de su generación. |
| Historial de desarrollo en GitHub | Enlace al repositorio y registro de commits. |