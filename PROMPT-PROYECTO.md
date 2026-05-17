# Sala de Juegos — Documento maestro del proyecto (TP Programación IV)

> **Propósito de este archivo:** servir como referencia única y detallada del proyecto para desarrollo, defensa oral, corrección de bugs y continuación de sprints. Describe objetivos, arquitectura, implementaciones por sprint, tablas en Supabase, rutas, servicios, guards y pendientes.

---

## Índice

1. [Objetivo del proyecto](#1-objetivo-del-proyecto)
2. [Stack tecnológico](#2-stack-tecnológico)
3. [Arquitectura general](#3-arquitectura-general)
4. [Estructura de carpetas y qué hay en cada una](#4-estructura-de-carpetas-y-qué-hay-en-cada-una)
5. [Flujo de la aplicación](#5-flujo-de-la-aplicación)
6. [Rutas y lazy loading](#6-rutas-y-lazy-loading)
7. [Supabase: autenticación y tablas](#7-supabase-autenticación-y-tablas)
8. [Servicios (capa de negocio)](#8-servicios-capa-de-negocio)
9. [Guards (porteros de rutas)](#9-guards-porteros-de-rutas)
10. [Pantallas y componentes](#10-pantallas-y-componentes)
11. [Juegos implementados](#11-juegos-implementados)
12. [Sprints: requisitos y estado](#12-sprints-requisitos-y-estado)
13. [Bugs y mejoras pendientes](#13-bugs-y-mejoras-pendientes)
14. [Convenciones y decisiones técnicas](#14-convenciones-y-decisiones-técnicas)
15. [Cómo ejecutar y desplegar](#15-cómo-ejecutar-y-desplegar)
16. [Glosario rápido](#16-glosario-rápido)

---

## 1. Objetivo del proyecto

**Sala de Juegos** es una aplicación web (SPA) desarrollada en **Angular** para la materia **Programación IV** (TUP). Permite que usuarios registrados:

- Se registren e inicien sesión con **Supabase Auth**.
- Jueguen mini-juegos cognitivos (Ahorcado, Mayor o Menor, y más en Sprint 4).
- Guarden **puntajes** en base de datos al finalizar partidas.
- Participen en un **chat global** en tiempo real (Sprint 3).
- Consulten una sección **Quién Soy** con datos del autor desde **GitHub API**.
- Naveguen con una barra superior reactiva según el estado de sesión.

El trabajo se entrega por **sprints** (iteraciones). La arquitectura combina **componentes standalone** (pantallas principales) con un **NgModule** para el feature de juegos (`JuegosModule`), siguiendo el patrón del repositorio de referencia `clase_01`.

---

## 2. Stack tecnológico

| Tecnología | Versión (aprox.) | Rol en el proyecto |
|------------|------------------|---------------------|
| **Angular** | 21.2.x | Framework SPA: componentes, routing, forms, DI |
| **TypeScript** | 5.9.x | Tipado estático |
| **Angular Material** | 21.2.x | UI: toolbar, cards, form fields, buttons, snackbar, icons |
| **RxJS** | 7.8.x | Observables (`sesion$`, `usuario$`, `mensajes$`, HTTP) |
| **Supabase** | 2.105.x | Auth + PostgreSQL + Realtime |
| **Zone.js** | 0.16.x | Change detection clásica (habilitada en `angular.json`) |
| **HttpClient** | (Angular) | GitHub API, Deck of Cards API |
| **Firebase Hosting** | — | Despliegue estático (`public/`, `firebase.json`) |

**APIs externas usadas:**

| API | URL base | Uso |
|-----|----------|-----|
| GitHub Users | `https://api.github.com/users` | Pantalla Quién Soy (`nachomk`) |
| Deck of Cards | `https://deckofcardsapi.com/api/deck` | Juego Mayor o Menor |
| Open Trivia DB (Sprint 4) | `https://opentdb.com/api.php` | Preguntados (pendiente) |

**Repositorio de referencia para guards:** carpeta `guards` (facultad) — patrón `CanActivateFn`, `CanDeactivateFn`, `inject()`.

---

## 3. Arquitectura general

### 3.1 Diagrama conceptual

```
┌─────────────────────────────────────────────────────────────┐
│  index.html + styles.scss + material-theme.scss             │
└────────────────────────────┬────────────────────────────────┘
                             │
┌────────────────────────────▼────────────────────────────────┐
│  App (app.ts)                                                │
│  ├── NavBar (siempre visible)                                  │
│  └── router-outlet (contenido según URL)                     │
└────────────────────────────┬────────────────────────────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
   Standalone            NgModule              Standalone
   (loadComponent)    (loadChildren)         (loadComponent)
        │                    │                    │
   Home, Login,         JuegosModule           Chat, QuienSoy,
   Registro, Error     ├── Ahorcado            Error
                       └── MayorMenor
                             │
        ┌────────────────────┴────────────────────┐
        │         Servicios (singleton root)       │
        │  Supabase │ Github │ Cartas │ Puntajes │ Chat │
        └────────────────────┬────────────────────┘
                             │
                    Supabase Cloud
              (Auth + usuariosTabla + puntajesTabla + chatTabla)
```

### 3.2 Patrón híbrido: Standalone + NgModule

| Patrón | Dónde se usa | Por qué |
|--------|--------------|---------|
| **Standalone** (`standalone: true`) | Home, Login, Registro, NavBar, Chat, QuienSoy, Error, juegos (Ahorcado, MayorMenor) | Angular moderno; cada componente declara sus `imports` |
| **NgModule** (`JuegosModule`) | Feature `/juegos` | Agrupa rutas hijas; lazy load del módulo completo; alineado con `clase_01` |
| **loadComponent** en rutas hijas | `juegos-routing-module.ts` | Cada juego se carga en chunk separado al entrar a `/juegos/ahorcado` etc. |

### 3.3 Capas

1. **Presentación:** componentes `.ts` + `.html` + `.css`
2. **Routing:** `app.routes.ts`, `juegos-routing-module.ts`, guards
3. **Servicios:** lógica compartida e integración con APIs/Supabase
4. **Modelos:** interfaces en `clases/` (`Usuario`, `Puntaje`, `MensajeChat`, etc.)
5. **Persistencia:** Supabase (cliente en `Supabase` service)

---

## 4. Estructura de carpetas y qué hay en cada una

```
PrograIV-TP1/
├── public/                    # Build de producción (Firebase Hosting)
├── firebase.json              # Hosting: SPA rewrite a index.html
├── angular.json               # Config Angular (zone.js, output, etc.)
├── package.json
├── src/
│   ├── index.html             # Favicon SVG, Roboto, Material Icons
│   ├── styles.scss            # Variables CSS globales, snackbar-error
│   ├── material-theme.scss    # Tema Material 3 (Azure/Blue)
│   └── app/
│       ├── app.ts             # Root: NavBar + router-outlet
│       ├── app.html
│       ├── app.config.ts      # provideRouter, provideHttpClient
│       ├── app.routes.ts      # Rutas principales + authGuard
│       │
│       ├── clases/            # Interfaces TypeScript (modelos)
│       │   ├── usuario.ts
│       │   ├── github-user.ts
│       │   ├── puntaje.ts
│       │   ├── mensaje-chat.ts
│       │   ├── juego-activable.ts
│       │   └── carta.ts
│       │
│       ├── services/          # Servicios injectables (providedIn: 'root')
│       │   ├── supabase.ts    # Auth + DB + sesion$/usuario$
│       │   ├── github.ts
│       │   ├── carta.ts       # Deck of Cards API
│       │   ├── puntaje.ts     # CRUD puntajesTabla
│       │   └── chat.ts        # Chat + Realtime
│       │
│       ├── guards/
│       │   ├── auth-guards.ts       # CanActivate: login obligatorio
│       │   └── juego-activo-guard.ts # CanDeactivate: partida en curso
│       │
│       ├── components/        # Pantallas standalone
│       │   ├── nav-bar/       # Toolbar global
│       │   ├── home/
│       │   ├── login/
│       │   ├── registro/
│       │   ├── quien-soy/
│       │   ├── chat/
│       │   ├── error/         # 404
│       │   ├── alerts/        # (esqueleto vacío — alertas Sprint 4/bugs)
│       │   └── navbar/        # (legacy, no usar — reemplazado por nav-bar)
│       │
│       └── juegos/
│           ├── juegos.module.ts
│           ├── juegos-routing-module.ts
│           ├── ahorcado/
│           └── mayor-menor/
```

### 4.1 Detalle por carpeta `clases/`

| Archivo | Contenido |
|---------|-----------|
| `usuario.ts` | `email`, `nombre`, `apellido`, `edad` — fila en `usuariosTabla` |
| `github-user.ts` | Campos de la API de GitHub (`login`, `avatar_url`, `public_repos`, etc.) |
| `puntaje.ts` | `email_usuario`, `juego`, `puntos`, `tiempo_segundos?`, `fecha?` |
| `mensaje-chat.ts` | `email_usuario`, `nombre_usuario`, `mensaje`, `fecha?` |
| `juego-activable.ts` | Contrato: `partidaActiva(): boolean` — para `juegoActivoGuard` |
| `carta.ts` | `Carta`, `RespuestaMazo`, `RespuestaCarta` — API de naipes |

### 4.2 Detalle por servicio

| Servicio | Responsabilidad | Métodos principales |
|----------|-----------------|---------------------|
| **Supabase** | Cliente único de Supabase; estado de sesión y perfil | `registrar`, `iniciarSesion`, `cerrarSesion`, `obtenerSesionActual`, `obtenerUsuarioPorEmail`, `guardarDatosUsuario`, `sesion$`, `usuario$` |
| **Github** | HTTP GET perfil GitHub | `getUser(username)` |
| **Cartas** | Mazo virtual | `crearMazo()`, `sacarCarta(deckId)` |
| **Puntajes** | Persistencia de scores | `guardar`, `obtenerPorJuego`, `obtenerPorUsuario` |
| **Chat** | Histórico + Realtime INSERT | `inicializar()`, `enviar()`, `mensajes$` |

---

## 5. Flujo de la aplicación

### 5.1 Usuario no logueado

1. Entra a `/` → **Home** muestra bienvenida genérica + botones Registro / Login.
2. Puede ir a `/login` o `/registro`.
3. **Registro:** valida formulario → `signUp` → insert en `usuariosTabla` → login automático → redirect `/`.
4. **Login:** `signInWithPassword` → `sesion$` emite → NavBar y Home muestran nombre.

### 5.2 Usuario logueado

1. NavBar: links Home, Quién Soy, Chat, nombre, Cerrar sesión.
2. Home: saludo con nombre + grid de juegos (`disponible: true/false`).
3. Juegos en `/juegos/...` — requiere `authGuard` en ruta padre.
4. Al salir de un juego con partida activa → `juegoActivoGuard` → `confirm()`.

### 5.3 Persistencia de sesión

- Supabase guarda token en **localStorage**.
- Al iniciar la app: `getSession()` + `onAuthStateChange` actualizan `sesionSubject`.
- `authGuard` usa `obtenerSesionActual()` **async** para no redirigir al login antes de restaurar sesión.

---

## 6. Rutas y lazy loading

### 6.1 Tabla de rutas (`app.routes.ts`)

| Path | Componente / Módulo | Guard | Lazy |
|------|---------------------|-------|------|
| `''` | Home | — | `loadComponent` |
| `login` | Login | — | `loadComponent` |
| `registro` | Registro | — | `loadComponent` |
| `quien-soy` | QuienSoy | `authGuard` | `loadComponent` |
| `juegos` | JuegosModule | `authGuard` | `loadChildren` |
| `chat` | Chat | `authGuard` | `loadComponent` |
| `**` | Error (404) | — | `loadComponent` |

### 6.2 Rutas hijas (`juegos-routing-module.ts`)

| Path completo | Componente | Guard salida |
|---------------|------------|--------------|
| `/juegos/ahorcado` | Ahorcado | `juegoActivoGuard` |
| `/juegos/mayor-menor` | MayorMenor | `juegoActivoGuard` |

Cada ruta hija usa **`loadComponent`** → el juego debe ser **`standalone: true`** con sus propios `imports` de Material.

---

## 7. Supabase: autenticación y tablas

### 7.1 Credenciales

Configuradas en `src/app/services/supabase.ts`:

- URL del proyecto Supabase
- **Anon key** (pública, para cliente browser)

> En producción idealmente usar `environment.ts`; en el TP están en el servicio.

### 7.2 Tabla `usuariosTabla`

| Columna | Tipo | Descripción |
|---------|------|-------------|
| `id` | bigint PK | Autoincremental |
| `email` | text | Mismo email que Auth |
| `nombre` | text | |
| `apellido` | text | |
| `edad` | int | |

Se inserta en **registro** después de `signUp`. Se lee con `obtenerUsuarioPorEmail` (`.maybeSingle()`).

### 7.3 Tabla `puntajesTabla`

| Columna | Tipo | Descripción |
|---------|------|-------------|
| `id` | bigint PK | |
| `email_usuario` | text | Quién jugó |
| `juego` | text | `'ahorcado'`, `'mayor-menor'`, etc. |
| `puntos` | int | Métrica principal |
| `tiempo_segundos` | int nullable | Usado por Ahorcado |
| `fecha` | timestamptz | Default `now()` |

### 7.4 Tabla `chatTabla`

| Columna | Tipo | Descripción |
|---------|------|-------------|
| `id` | bigint PK | |
| `email_usuario` | text | |
| `nombre_usuario` | text | Denormalizado para UI |
| `mensaje` | text | |
| `fecha` | timestamptz | |

**Realtime:** activar `chatTabla` en publicación `supabase_realtime`. En código el filtro usa `table: 'chattabla'` (minúsculas en Postgres).

### 7.5 RLS

Para la cursada suele usarse **RLS desactivada** en estas tablas. Si RLS está activa sin policies de SELECT, el chat carga vacío pero INSERT puede funcionar.

---

## 8. Servicios (capa de negocio)

### 8.1 Supabase — estado reactivo

```text
sesionSubject (BehaviorSubject<Session | null>)
    └── sesion$  → NavBar, Home (@if sesion$ | async)

usuarioSubject (BehaviorSubject<Usuario | null>)
    └── usuario$  → disponible; Home/NavBar también fetchean por email en ngOnInit

onAuthStateChange → actualiza sesion$
sesion$.subscribe → si hay email, obtenerUsuarioPorEmail → usuarioSubject
```

### 8.2 Chat — flujo Realtime

1. `inicializar()` una sola vez (`inicializado` flag).
2. `SELECT * FROM chatTabla ORDER BY fecha ASC`.
3. Suscripción canal `postgres_changes` evento `INSERT`.
4. `enviar()` hace `INSERT`; el callback Realtime agrega el mensaje al array.

---

## 9. Guards (porteros de rutas)

### 9.1 `authGuard` (`CanActivateFn`)

**Archivo:** `guards/auth-guards.ts`

- Inyecta `Supabase` y `Router`.
- `await supabase.obtenerSesionActual()`.
- Si hay `sesion.user` → `true`.
- Si no → `router.navigate(['/login'])` y `false`.

**Rutas protegidas:** `quien-soy`, `juegos`, `chat`.

### 9.2 `juegoActivoGuard` (`CanDeactivateFn`)

**Archivo:** `guards/juego-activo-guard.ts`

- Genérico sobre `JuegoActivable`.
- Si `!component.partidaActiva()` → deja salir.
- Si partida activa → `confirm('Hay una partida en curso...')`.

**Implementan `JuegoActivable`:** Ahorcado, MayorMenor.

**Pendiente (bug/UX):** reemplazar `confirm()` por `MatDialog` vía componente `alerts/` (esqueleto vacío).

---

## 10. Pantallas y componentes

### 10.1 NavBar (`nav-bar`)

- Material Toolbar.
- Links: Home, Quién Soy.
- Si logueado: Chat, nombre (`usuarioInfo?.nombre || email`), Cerrar sesión.
- Si no: Login, Registrarse.
- Usa `sesion$` y fetch de `usuariosTabla` en `ngOnInit` + `ChangeDetectorRef.detectChanges()`.

### 10.2 Home (`home`)

- Hero condicional: logueado vs invitado.
- Grid de 4 juegos con flag `disponible`.
- Ahorcado y Mayor o Menor: link activo.
- Preguntados y Numberdle: card gris "Sprint 4".

### 10.3 Login (`login`)

- Reactive Forms: email, clave.
- Validación + errores en español vía `MatSnackBar`.
- **Acceso rápido:** 3 botones Profe 1/2/3 — deben **solo rellenar** campos; el usuario aprieta **Ingresar** manualmente (bug reportado si auto-login).

### 10.4 Registro (`registro`)

- Campos: email, nombre, apellido, edad, clave.
- Validators incl. `maxLength` en textos.
- Flujo: signUp → insert `usuariosTabla` → login → snackbar → `/`.

### 10.5 Quién Soy (`quien-soy`)

- `HttpClient` → GitHub user `nachomk`.
- Estados: loading spinner, error, datos en `mat-card`.
- Bio fija: "Desarrollador de Software en Accusys Technology".
- Segunda card: descripción de **Numberdle** (juego propio Sprint 4).

### 10.6 Chat (`chat`)

- Standalone, `FormsModule` + `ngModel` para input.
- Lista mensajes con `mensajes$ | async`.
- Clase `chat__mensaje--propio` si `email_usuario === emailActual`.
- Scroll al final en cada mensaje nuevo.
- **Pendiente:** migrar a **signals** + scroll según clase de facultad.

### 10.7 Error (`error`)

- Ruta comodín `**`.
- Card 404 + botón volver a Home.

---

## 11. Juegos implementados

### 11.1 Ahorcado

| Aspecto | Implementación actual |
|---------|------------------------|
| Entrada | Botones A–Z + Ñ (no teclado físico) |
| Palabras | Array fijo en español (`PALABRAS`) |
| Errores máx. | 6 |
| UI vidas | Corazones Material (pendiente: silueta clásica SVG) |
| Fin partida | Guarda en `puntajesTabla`: `juego: 'ahorcado'`, puntos, `tiempo_segundos` |
| Guard salida | `partidaActiva()` = `!partidaTerminada` |

### 11.2 Mayor o Menor

| Aspecto | Implementación actual |
|---------|------------------------|
| API | deckofcardsapi.com — mazo shuffle + draw |
| Mecánica | Predecir si próxima carta es mayor o menor (empate = acierto) |
| Valores figuras | As=1, J=10, Q=11, K=12 (valores custom del alumno) |
| Fin partida | `puntos` = cantidad de aciertos |
| Change detection | `ChangeDetectorRef` en subscribes HTTP |
| Pendiente | 3 vidas, +0 al errar, leyenda de figuras visible |

---

## 12. Sprints: requisitos y estado

### Sprint 1 — Cimientos ✅

| Requisito | Estado |
|-----------|--------|
| Estructura Angular con routing | ✅ |
| NavBar + Home | ✅ |
| Angular Material (no Bootstrap) | ✅ |
| Página 404 | ✅ |
| Estilos globales / tema | ✅ |
| Lazy loading en rutas principales | ✅ |

### Sprint 2 — Auth + Quién Soy ✅

| Requisito | Estado |
|-----------|--------|
| Registro con campos extra (nombre, apellido, edad) | ✅ |
| Login / logout | ✅ |
| Sesión persistente | ✅ |
| UI condicional según sesión | ✅ |
| Integración GitHub API en Quién Soy | ✅ |
| Validación formularios + mensajes amigables | ✅ |
| Acceso rápido profesores | ✅ (ajustar: no auto-login) |

### Sprint 3 — Juegos + Chat ✅

| Requisito | Estado |
|-----------|--------|
| Ahorcado con botones abecedario | ✅ |
| Guardar puntaje/tiempo Ahorcado | ✅ |
| Mayor o Menor con API cartas | ✅ |
| Guardar aciertos Mayor o Menor | ✅ |
| Chat global logueados | ✅ |
| Guardar mensajes en BD | ✅ |
| Realtime (INSERT) | ✅ (verificar `chattabla` + RLS) |
| Mensaje propio diferenciado | ✅ |
| Guards auth + salida de partida | ✅ |
| Módulo juegos lazy | ✅ |

### Sprint 4 — Pendiente 🔲

| Requisito | Descripción |
|-----------|-------------|
| **Preguntados** | API del listado [public-apis](https://github.com/public-apis/public-apis) (ej. Open Trivia DB). Opciones = botones. Guardar aciertos en BD. |
| **Numberdle** | Juego propio (Wordle 4 dígitos). Reglas en Quién Soy. Guardar desempeño en BD. |
| **Página Resultados** | 4 tablas (una por juego), ranking mejor → peor por jugador. |
| Activar cards Home | `disponible: true` en Preguntados y Numberdle + rutas en `juegos-routing-module` |

---

## 13. Bugs y mejoras pendientes

### Prioridad alta (corrección pedida)

| # | Bug / mejora | Archivos involucrados |
|---|--------------|---------------------|
| 1 | Login rápido: solo `patchValue`, usuario debe clickear **Ingresar** | `login.ts`, `login.html` (`$event`, `preventDefault`, `bloqueoEnvioAutomatico`) |
| 2 | Chat: Realtime + **signals** + auto-scroll (clase facultad) | `chat.ts`, `chat.html` — **postergado por alumno** |
| 3 | Ahorcado: silueta con extremidades + mostrar puntos al final | `ahorcado.html`, `ahorcado.css`, `ahorcado.ts` |
| 4 | Mayor o Menor: 3 vidas, error = +0 puntos, leyenda As/J/Q/K | `mayor-menor.ts`, `mayor-menor.html` |

### Prioridad media (opcional / UX)

| # | Mejora | Archivos |
|---|--------|----------|
| 5 | Reemplazar `confirm()` del guard por `MatDialog` | `juego-activo-guard.ts`, `components/alerts/` |
| 6 | Centralizar `usuario$` en Home/NavBar (menos `detectChanges` manual) | `supabase.ts`, `nav-bar.ts`, `home.ts` |
| 7 | Quitar `console.log` de `chat.ts` en producción | `chat.ts` |
| 8 | Mover credenciales Supabase a `environment.ts` | `environment.ts`, `supabase.ts` |

---

## 14. Convenciones y decisiones técnicas

### 14.1 Nombres de archivos

- Kebab-case: `nav-bar.ts`, `mayor-menor.ts`
- Clases PascalCase sin sufijo: `Home`, `Login`, `Ahorcado`
- Servicios en singular o plural según caso: `Supabase`, `Puntajes`, `Cartas`

### 14.2 Inyección de dependencias

- Preferencia: `inject()` en componentes nuevos.
- Algunos componentes usan `constructor()` (QuienSoy, juegos).

### 14.3 Formularios

- Login / Registro: **Reactive Forms** (`FormGroup`, `Validators`).
- Chat input: **Template-driven** (`ngModel`) por simplicidad.

### 14.4 Change detection

- Proyecto usa **Zone.js**.
- Cuando datos llegan por `subscribe`/`await` fuera de eventos DOM, usar `ChangeDetectorRef.detectChanges()` (Home, NavBar, MayorMenor, Chat).

### 14.5 Control flow en templates

- Angular 17+: `@if`, `@else`, `@for`, `@empty` (no `*ngIf` legacy en código nuevo).

### 14.6 BEM en CSS

- Clases tipo `bloque__elemento--modificador` (ej. `home__juego-card--proximo`).

---

## 15. Cómo ejecutar y desplegar

### Desarrollo local

```bash
npm install
npm start
# o: ng serve
# Abrir http://localhost:4200
```

### Build producción

```bash
ng build
# Salida configurada hacia public/ (según angular.json del proyecto)
```

### Firebase Hosting

- `firebase.json` apunta `public` como carpeta estática.
- Rewrite `**` → `/index.html` para SPA.
- Desplegar con Firebase CLI después de build.

### Tests

```bash
ng test
# Regla del curso: patrón AAA en *.spec.ts, coverage > 0%
```

---

## 16. Glosario rápido

| Término | Significado en este proyecto |
|---------|----------------------------|
| **Standalone component** | Componente que importa sus dependencias en `@Component({ imports: [...] })` |
| **Lazy loading** | Cargar código solo al navegar a una ruta (`loadComponent` / `loadChildren`) |
| **Guard** | Función que permite o bloquea navegación |
| **BehaviorSubject** | Observable con valor actual; usado para sesión y mensajes |
| **Realtime** | Supabase notifica INSERT en `chatTabla` sin polling |
| **maybeSingle()** | Query que devuelve 0 o 1 fila sin error si no hay match |
| **JuegoActivable** | Interfaz para saber si hay partida en curso antes de salir |

---

## Anexo: prompt corto para IA / continuación de desarrollo

Copiá este bloque al iniciar un chat nuevo sobre el proyecto:

```text
Proyecto: Sala de Juegos (Angular 21 + Material + Supabase).
TP Programación IV, entregas por sprints.

Arquitectura: app standalone con NavBar global; rutas en app.routes.ts con loadComponent;
feature juegos en JuegosModule (loadChildren) con rutas hijas loadComponent (Ahorcado, MayorMenor standalone).
Guards: authGuard (async, obtenerSesionActual) en quien-soy, juegos, chat; juegoActivoGuard (CanDeactivate, JuegoActivable).

Supabase: usuariosTabla, puntajesTabla, chatTabla + Realtime en chattabla.
Servicios root: Supabase, Github, Cartas, Puntajes, Chat.

Hecho: Sprint 1-3 (auth, juegos, chat). Pendiente Sprint 4: Preguntados (API trivia), Numberdle, página Resultados (4 tablas ranking).
Bugs: login rápido solo rellena; ahorcado silueta; mayor-menor 3 vidas; chat signals (postergado).

Seguir convenciones: español en UI, Reactive Forms en auth, BEM en CSS, inject(), sin Bootstrap.
Referencia guards: repo facultad (CanActivateFn/CanDeactivateFn con inject).
```

---

*Documento generado para el repositorio PrograIV-TP1. Actualizar cuando se complete Sprint 4 o se resuelvan bugs de la sección 13.*
