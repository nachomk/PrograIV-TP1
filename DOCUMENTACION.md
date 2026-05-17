# Sala de Juegos — Documentación completa del proyecto

> **TP Programación IV (TUP)** — Guía de estudio para leer en paralelo con el código.  
> **Repositorio:** `PrograIV-TP1` · **Stack:** Angular 21 + Material + Supabase + Firebase Hosting

---

## Cómo usar esta guía

1. Leé cada sprint en orden (1 → 4).
2. Cuando el texto cite un archivo, **abrilo en el IDE** y seguí línea por línea.
3. Los bloques con ruta (`src/app/...`) son los archivos más importantes de esa sección.
4. `PROMPT-PROYECTO.md` es la referencia técnica resumida; **este documento** explica el *por qué* y el *cómo* de cada pieza.

---

## Índice

1. [Visión general](#1-visión-general)
2. [Arranque de la aplicación](#2-arranque-de-la-aplicación)
3. [Estructura de carpetas](#3-estructura-de-carpetas)
4. [Sprint 1 — Autenticación y navegación](#4-sprint-1--autenticación-y-navegación)
5. [Sprint 2 — Juegos y puntajes](#5-sprint-2--juegos-y-puntajes)
6. [Sprint 3 — Chat en vivo y Quién Soy](#6-sprint-3--chat-en-vivo-y-quién-soy)
7. [Sprint 4 — Preguntados, Numberdle y Resultados](#7-sprint-4--preguntados-numberdle-y-resultados)
8. [Capa transversal](#8-capa-transversal)
9. [Supabase — tablas y flujos](#9-supabase--tablas-y-flujos)
10. [Flujos de usuario completos](#10-flujos-de-usuario-completos)
11. [Ejecutar, testear y desplegar](#11-ejecutar-testear-y-desplegar)
12. [Estado de bugs y mejoras](#12-estado-de-bugs-y-mejoras)
13. [Glosario](#13-glosario)

---

## 1. Visión general

### ¿Qué hace la app?

Una **SPA** (Single Page Application) donde el usuario:

- Se **registra** e **inicia sesión** (Supabase Auth).
- Ve una **Home** con tarjetas de juegos.
- Juega **Ahorcado**, **Mayor o Menor**, **Preguntados** y **Numberdle**.
- Guarda **puntajes** en base de datos al terminar partidas.
- Chatea en **tiempo real** con otros usuarios.
- Consulta **Quién Soy** (datos desde GitHub API).
- Ve **rankings** en la página Resultados.

### Patrón arquitectónico

```
main.ts → bootstrapApplication(App, appConfig)
              │
              ├── App (shell)
              │     ├── NavBar (siempre visible)
              │     └── router-outlet (cambia según URL)
              │
              ├── Rutas standalone (loadComponent): Home, Login, Chat...
              └── Rutas lazy (loadChildren): /juegos → JuegosModule
                        └── hijas lazy: /juegos/ahorcado, etc.
              │
              └── Servicios singleton (providedIn: 'root')
                    Supabase | Puntajes | Chat | Cartas | Trivia | Github
```

| Concepto | En este proyecto |
|----------|------------------|
| **Standalone** | Componente declara sus `imports` en `@Component` |
| **NgModule** | Solo `JuegosModule` agrupa el feature de juegos |
| **Lazy loading** | El código del juego se descarga al entrar a su ruta |
| **Guard** | Función que permite o bloquea navegación |
| **Injectable root** | Un solo servicio compartido en toda la app |

---

## 2. Arranque de la aplicación

### `src/main.ts`

```typescript
bootstrapApplication(App, appConfig)
```

- Punto de entrada: monta el componente raíz `App` con la configuración global.
- No usa `AppModule` clásico; es el estilo **standalone** de Angular moderno.

### `src/app/app.config.ts`

| Provider | Función |
|----------|---------|
| `provideRouter(routes)` | Activa el enrutador con las rutas de `app.routes.ts` |
| `provideHttpClient()` | Permite usar `HttpClient` (GitHub, cartas, trivia) |
| `provideBrowserGlobalErrorListeners()` | Escucha errores globales del navegador |

> **Nota:** Si el diálogo Material se ve sin animación, podés agregar `provideAnimationsAsync()` aquí.

### `src/app/app.ts` + `app.html`

```html
<app-nav-bar></app-nav-bar>
<router-outlet></router-outlet>
```

- **NavBar:** toolbar fija arriba; reacciona a `sesion$`.
- **router-outlet:** hueco donde Angular renderiza Home, Login, un juego, etc.

### `src/app/app.routes.ts` — mapa de URLs

| Ruta | Componente | Guard |
|------|--------------|-------|
| `''` | Home | — |
| `login` | Login | — |
| `registro` | Registro | — |
| `quien-soy` | QuienSoy | `authGuard` |
| `juegos/*` | JuegosModule (hijos) | `authGuard` |
| `chat` | Chat | `authGuard` |
| `resultados` | Resultados | `authGuard` |
| `**` | Error (404) | — |

`loadComponent: () => import(...)` = **lazy load**: el chunk del componente se descarga solo al visitar esa URL.

---

## 3. Estructura de carpetas

```
src/
├── main.ts                    # Bootstrap
├── index.html                 # HTML raíz
├── styles.scss                # Estilos globales
├── material-theme.scss        # Tema Angular Material
├── environment/
│   └── environment.ts         # API key Quiz Contest
└── app/
    ├── app.ts / app.html / app.config.ts / app.routes.ts
    ├── clases/                # Interfaces TypeScript (modelos)
    ├── config/                # Mapas estáticos (trivia-imagenes)
    ├── guards/                # authGuard, juegoActivoGuard
    ├── services/              # Lógica + APIs + Supabase
    ├── components/            # Pantallas standalone
    │   ├── home, login, registro, nav-bar
    │   ├── chat, quien-soy, resultados, error, alerts
    └── juegos/                # Feature juegos
        ├── juegos.module.ts
        ├── juegos-routing-module.ts
        ├── ahorcado/
        ├── mayor-menor/
        ├── preguntados/
        └── numberdle/
```

**Convención de nombres:** archivos en *kebab-case* (`mayor-menor.ts`), clases en *PascalCase* (`MayorMenor`), CSS con **BEM** (`bloque__elemento--modificador`).

---

## 4. Sprint 1 — Autenticación y navegación

**Objetivo del sprint:** que un usuario pueda registrarse, iniciar sesión, ver la home y navegar con una barra superior según si está logueado o no.

### 4.1 Modelo — `src/app/clases/usuario.ts`

```typescript
export interface Usuario {
  email: string;
  nombre: string;
  apellido: string;
  edad: number;
}
```

Representa una fila de `usuariosTabla` en Supabase (datos extra además del Auth).

---

### 4.2 Servicio central — `src/app/services/supabase.ts`

Este es el **corazón** del Sprint 1. Todo lo que habla con Supabase pasa por aquí.

#### Cliente y sesión (líneas 16-44)

```typescript
clienteSupabase = createClient(URL, ANON_KEY);
private sesionSubject = new BehaviorSubject<Session | null>(null);
readonly sesion$ = this.sesionSubject.asObservable();
private usuarioSubject = new BehaviorSubject<Usuario | null>(null);
readonly usuario$ = this.usuarioSubject.asObservable();
```

| Pieza | Qué hace |
|-------|----------|
| `createClient` | Crea el cliente JS de Supabase |
| `BehaviorSubject` | Observable con **valor actual**; emite el último estado a nuevos suscriptores |
| `sesion$` | Stream de la sesión Auth (logueado / no) |
| `usuario$` | Stream del perfil en `usuariosTabla` |

**Constructor — flujo:**

1. `getSession()` → carga sesión si el usuario ya estaba logueado (refresh).
2. `onAuthStateChange` → cada login/logout actualiza `sesionSubject`.
3. Suscripción a `sesion$`: si hay email, busca fila en `usuariosTabla` y actualiza `usuario$`.

#### Auth (líneas 46-74)

| Método | Llama a Supabase |
|--------|------------------|
| `registrar(correo, clave)` | `auth.signUp` |
| `iniciarSesion(correo, clave)` | `auth.signInWithPassword` |
| `cerrarSesion()` | `auth.signOut` + navega a `/` |
| `obtenerUsuarioActual()` | Devuelve `User` de Auth del subject |
| `obtenerSesionActual()` | `getSession()` async (lo usa el guard) |

#### Base de datos (líneas 76-100)

| Método | Tabla | Operación |
|--------|-------|-----------|
| `guardarDatosUsuario(...)` | `usuariosTabla` | INSERT |
| `obtenerDatosUsuario()` | `usuariosTabla` | SELECT * |
| `obtenerUsuarioPorEmail(correo)` | `usuariosTabla` | SELECT con `.eq('email')` + `.maybeSingle()` |

> `maybeSingle()` = 0 o 1 fila sin error si no existe.

---

### 4.3 Login — `src/app/components/login/login.ts`

#### Formulario reactivo (líneas 33-36)

```typescript
loginForm = new FormGroup({
  email: new FormControl('', [Validators.required, Validators.email]),
  clave: new FormControl('', [Validators.required, Validators.minLength(6)]),
});
```

- **Reactive Forms:** el estado del form vive en el `.ts`, no solo en el HTML.
- Validators se evalúan antes de enviar.

#### `enviar()` (líneas 46-54)

1. `markAllAsTouched()` → muestra errores en campos tocados.
2. Si `invalid`, return.
3. Llama `iniciarSesionConCredenciales`.

#### `loginRapido()` (líneas 56-58) — Bug #1 resuelto

```typescript
this.loginForm.patchValue({ email: correo, clave: clave });
```

- Solo **rellena** campos; el usuario debe apretar **Ingresar**.
- En `login.html` los botones tienen `type="button"` para no disparar submit del form.

#### Errores amigables (líneas 78-93)

Traduce mensajes de Supabase (`Invalid login credentials`, etc.) a español con `MatSnackBar`.

---

### 4.4 Registro — `src/app/components/registro/registro.ts`

#### Flujo `enviar()` (líneas 77-130)

```
1. Validar formulario
2. supabase.registrar()        → Auth: crea usuario
3. guardarDatosUsuario()      → INSERT en usuariosTabla
4. iniciarSesion()              → Auto-login
5. snackBar + navigate(['/'])
```

Si falla el paso 3 pero Auth OK, avisa que la cuenta existe pero hubo error en datos.

---

### 4.5 Guard de autenticación — `src/app/guards/auth-guards.ts`

```typescript
export const authGuard: CanActivateFn = async (...) => {
  const sesion = await supabase.obtenerSesionActual();
  if (sesion?.user) return true;
  router.navigate(['/login']);
  return false;
};
```

- **CanActivateFn:** función (no clase) que Angular ejecuta **antes** de entrar a la ruta.
- Usa `inject()` para obtener servicios (patrón moderno).
- Protege: `quien-soy`, `juegos`, `chat`, `resultados`.

---

### 4.6 NavBar — `src/app/components/nav-bar/nav-bar.ts`

- Expone `sesion$` al template con `async` pipe (en el HTML).
- En `ngOnInit`, suscribe a `sesion$` y carga `usuarioInfo` con `obtenerUsuarioPorEmail`.
- `cdr.detectChanges()` porque la respuesta async puede llegar fuera del ciclo de Angular (Zone.js a veces no detecta solo).

**Enlaces típicos en HTML:** Home, Juegos, Chat, Quién Soy, Login/Registro o Cerrar sesión según `sesion$`.

---

### 4.7 Home — `src/app/components/home/home.ts`

#### Array de juegos (líneas 31-36)

```typescript
{ nombre: 'Ahorcado', ruta: '/juegos/ahorcado', disponible: true, ... }
```

- `disponible: true` → card clickeable con `routerLink`.
- `disponible: false` → card gris “Próximamente” (ya no usado; los 4 están activos).

#### Sesión (líneas 38-47)

Mismo patrón que NavBar: subscribe a `sesion$`, carga nombre del usuario, `detectChanges()`.

---

### 4.8 Checklist Sprint 1

| Archivo | Abrí y revisá |
|---------|----------------|
| `supabase.ts` | Cliente, subjects, auth, usuariosTabla |
| `login.ts` + `login.html` | Form, login rápido, submit |
| `registro.ts` + `registro.html` | Registro en 2 pasos (Auth + tabla) |
| `auth-guards.ts` | Protección de rutas |
| `nav-bar.ts` + `.html` | Toolbar reactiva |
| `home.ts` + `.html` | Cards de juegos |
| `app.routes.ts` | Todas las rutas |

---

## 5. Sprint 2 — Juegos y puntajes

**Objetivo:** implementar juegos con guardado de puntajes y evitar salir accidentalmente de una partida en curso.

### 5.1 Modelos

#### `src/app/clases/puntaje.ts`

```typescript
export interface Puntaje {
  email_usuario: string;
  juego: string;           // 'ahorcado' | 'mayor-menor' | ...
  puntos: number;
  tiempo_segundos?: number | null;
  fecha?: string;
}
```

#### `src/app/clases/juego-activable.ts`

```typescript
export interface JuegoActivable {
  partidaActiva(): boolean;
}
```

Contrato para el guard `juegoActivoGuard`: si hay partida en curso, pregunta antes de salir.

#### `src/app/clases/carta.ts`

Tipos para la API [Deck of Cards](https://deckofcardsapi.com): `Carta`, `RespuestaMazo`, `RespuestaCarta`.

---

### 5.2 Servicio puntajes — `src/app/services/puntaje.ts`

| Método | Qué hace |
|--------|----------|
| `guardar(puntaje)` | INSERT en `puntajesTabla` |
| `obtenerPorJuego(juego)` | SELECT filtrado por juego, ordenado por puntos DESC |
| `obtenerPorUsuario(email)` | Historial de un usuario |
| `obtenerRankingPorJuego(juego)` | Similar a obtenerPorJuego |

Todos los juegos llaman `puntajes.guardar()` al terminar la partida.

---

### 5.3 Servicio cartas — `src/app/services/carta.ts`

```typescript
crearMazo()  → GET .../deck/new/shuffle/
sacarCarta(deckId) → GET .../deck/{id}/draw/?count=1
```

Usado solo por **Mayor o Menor**. Devuelve `Observable`; el componente hace `.subscribe()`.

---

### 5.4 Módulo y rutas de juegos

#### `src/app/juegos/juegos.module.ts`

- NgModule **mínimo**: importa `JuegosRoutingModule` y Material común.
- Los componentes de juego son **standalone**; no se declaran en `declarations`.

#### `src/app/juegos/juegos-routing-module.ts`

Cada ruta hija:

```typescript
{
  path: 'ahorcado',
  loadComponent: () => import('./ahorcado/ahorcado').then(m => m.Ahorcado),
  canDeactivate: [juegoActivoGuard],
}
```

| Ruta completa | Componente |
|---------------|--------------|
| `/juegos/ahorcado` | Ahorcado |
| `/juegos/mayor-menor` | MayorMenor |
| `/juegos/preguntados` | Preguntados |
| `/juegos/numberdle` | Numberdle |

`canDeactivate` = al **salir** de la ruta (ej. clic en Home), ejecuta `juegoActivoGuard`.

---

### 5.5 Guard salida de partida — `src/app/guards/juego-activo-guard.ts`

```typescript
if (!component.partidaActiva()) return true;

return dialog.open(Alerts, { ... })
  .afterClosed()
  .pipe(map(salir => salir === true));
```

- Si no hay partida activa → deja salir.
- Si hay partida → abre diálogo Material (`Alerts`).
- `true` = usuario confirmó salir; `false` = seguir jugando.

---

### 5.6 Ahorcado — `src/app/juegos/ahorcado/ahorcado.ts`

#### Estado principal

| Propiedad | Significado |
|-----------|-------------|
| `palabra` | Palabra secreta (array `PALABRAS`) |
| `letrasReveladas` | `_` o letra visible por posición |
| `letrasIntentadas` | Set de letras ya probadas |
| `errores` | 0..6 (dibujo SVG) |
| `partidaTerminada` | Fin de juego |
| `puntosPartida` | Puntos guardados (se muestran al final) |

#### `presionarLetra(letra)` (líneas 59-76)

1. Ignora si partida terminada o letra repetida.
2. Si la letra está en la palabra → revela posiciones.
3. Si no → `errores++`.
4. Gana si no quedan `_`; pierde si `errores >= 6`.

#### SVG en `ahorcado.html`

Líneas con `@if (errores >= N)` dibujan cabeza, torso, brazos, piernas progresivamente.

#### `terminarPartida(gano)` (líneas 87-104)

- Calcula `tiempoFinSegundos`.
- Puntos: si gana = cantidad de letras reveladas; si pierde = 0.
- `puntajes.guardar({ juego: 'ahorcado', ... })`.

#### `partidaActiva()` → `!partidaTerminada`

---

### 5.7 Mayor o Menor — `src/app/juegos/mayor-menor/mayor-menor.ts`

#### Reglas implementadas

- Mazo de 52 cartas vía API externa.
- Comparás si la **siguiente** carta es mayor o menor que la actual.
- **3 vidas** (`vidasMax = 3`): al fallar perdés una vida, no termina al primer error.
- Puntos guardados = `aciertos` acumulados.
- Figuras: As=1, J=10, Q=11, K=12 (`valorNumerico`).

#### Flujo `iniciarPartida()`

1. `cartas.crearMazo()` → obtiene `deck_id`.
2. `sacarPrimeraCarta()` → muestra primera carta.

#### `predecir('mayor' | 'menor')`

1. Saca carta nueva.
2. Compara valores numéricos (`>=` para mayor, `<=` para menor — empate cuenta como acierto).
3. Acierto → `aciertos++`; si no quedan cartas → gana.
4. Error → `vidas--`; si `vidas === 0` → pierde.

#### HTML/CSS

- **Vidas:** corazones Material (`favorite` / `heart_broken`).
- **Leyenda de valores:** panel lateral fuera del card (`mayor-menor__leyenda-panel`).
- **Stats:** aciertos y cartas restantes dentro del card.

Usa `ChangeDetectorRef` porque las respuestas HTTP llegan por `subscribe`.

---

### 5.8 Checklist Sprint 2

| Archivo | Revisá |
|---------|--------|
| `puntaje.ts` | INSERT y SELECT rankings |
| `carta.ts` | API naipes |
| `juegos-routing-module.ts` | Lazy + canDeactivate |
| `juego-activo-guard.ts` + `alerts/` | Diálogo salir |
| `ahorcado.ts` + `.html` + `.css` | Lógica + SVG |
| `mayor-menor.ts` + `.html` + `.css` | Vidas + API cartas |

---

## 6. Sprint 3 — Chat en vivo y Quién Soy

### 6.1 Modelo chat — `src/app/clases/mensaje-chat.ts`

```typescript
export interface MensajeChat {
  id?: number;
  email_usuario: string;
  nombre_usuario: string;
  mensaje: string;
  fecha?: string;
}
```

---

### 6.2 Servicio chat — `src/app/services/chat.ts`

#### Signals (estado moderno)

```typescript
private mensajesSignal = signal<MensajeChat[]>([]);
readonly mensajes = this.mensajesSignal.asReadonly();
```

- **`signal`:** valor reactivo; al cambiar, Angular actualiza templates que leen `mensajes()`.
- **`asReadonly()`:** el componente no puede mutar el array desde afuera; solo el servicio.

#### `inicializar()` — una sola vez

1. **SELECT** histórico: `chatTabla` ordenado por `fecha ASC` → `mensajesSignal.set(data)`.
2. **Realtime:** canal `postgres_changes`, evento `INSERT`, tabla `chattabla` (minúsculas en Postgres).
3. Al llegar mensaje nuevo → `update` agregando al array (con deduplicación por `id`).

#### `enviar()` — Bug chat resuelto

```typescript
.insert([...]).select().single()
```

- No depende solo de Realtime para verse tu mensaje.
- Tras insert exitoso, agrega el mensaje al signal local.
- Si Realtime también llega, `some(m => m.id === nuevo.id)` evita duplicado.

---

### 6.3 Componente chat — `src/app/components/chat/chat.ts`

| Pieza | Función |
|-------|---------|
| `mensajes = chatService.mensajes` | Signal readonly en template: `mensajes()` |
| `effect(() => { this.mensajes(); scroll })` | Cada cambio en lista → scroll abajo |
| `@ViewChild('listaMensajes')` | Referencia al div con scroll |
| `scrollAlFinal()` | `scrollTop = scrollHeight` |
| `enviar()` | Obtiene nombre de `usuariosTabla`, llama `chatService.enviar` |

#### Template `chat.html`

```html
@for (msg of mensajes(); track msg.id ?? $index) { ... }
```

- `chat__mensaje--propio` si `msg.email_usuario === emailActual`.
- Form con `ngModel` en `nuevoMensaje` (template-driven solo aquí).

---

### 6.4 Quién Soy — GitHub API

#### `src/app/services/github.ts`

```typescript
getUser(username: string): Observable<GithubUser> {
  return this.http.get(`${apiUrl}/${username}`);
}
```

#### `src/app/clases/github-user.ts`

Campos típicos de GitHub: `login`, `name`, `avatar_url`, `bio`, `public_repos`, etc.

#### `src/app/components/quien-soy/quien-soy.ts`

- `username = 'nachomk'` fijo.
- `user$ = githubService.getUser(...).pipe(catchError(...))`.
- Template usa `user$ | async` para mostrar spinner / datos / error.

---

### 6.5 Checklist Sprint 3

| Archivo | Revisá |
|---------|--------|
| `chat.ts` (servicio) | signal, Realtime, enviar+select |
| `chat.ts` (componente) | effect, scroll, enviar |
| `chat.html` | @for mensajes(), form |
| `github.ts` + `quien-soy.ts` | HTTP + async pipe |

---

## 7. Sprint 4 — Preguntados, Numberdle y Resultados

### 7.1 Preguntados — API trivia

#### `src/environment/environment.ts`

```typescript
quizContestApiKey: '...'  // Header Authorization
```

#### `src/app/services/trivia.ts`

1. GET `https://api.quiz-contest.xyz/questions?limit=10&page=1`
2. Header `Authorization` con la API key.
3. `map(respuesta => respuesta.questions)` — la API devuelve wrapper `{ questions, total, page }`.
4. `agregarImagenes()` — une `imageUrl` desde mapa local.

#### `src/app/config/trivia-imagenes.ts`

```typescript
export const TRIVIA_IMAGENES_POR_ID: Record<string, string> = {
  'uuid-pregunta': '/assets/trivia-imgs/archivo.jpg',
};
```

La API **no trae imágenes**; vos las asociás por `id` de pregunta. Archivos en `src/assets/trivia-imgs/` (verificar que `angular.json` sirva assets si usás rutas `/assets/...`).

#### `src/app/clases/pregunta-trivia.ts`

- `correctAnswers` (string) — ojo: no es `correctAnswer`.
- `incorrectAnswers` (array).
- `OpcionTrivia` — mezcla correcta + incorrectas en el componente.

#### `src/app/juegos/preguntados/preguntados.ts` — flujo

```
cargarPreguntas() → trivia.obtenerPreguntas(10)
armarOpciones()   → [correcta, ...incorrectas] mezcladas
elegirOpcion()    → marca verde/rojo, espera 1.8s, siguiente
finalizarPartida() → guarda aciertos en puntajesTabla
```

- `partidaActiva()` → no terminó y hay preguntas cargadas.
- `traducirCategoria()` — mapa ES para categorías en inglés.

---

### 7.2 Numberdle — juego propio (Wordle numérico)

#### Reglas en código

| Constante | Valor |
|-----------|-------|
| `LONGITUD_NUMERO` | 5 dígitos |
| `MAX_INTENTOS` | 6 filas |

#### Estados de celda (`evaluarIntento`)

| Estado | Significado (como Wordle) |
|--------|---------------------------|
| `correcto` | Dígito y posición correctos |
| `presente` | Dígito existe en otro lugar |
| `ausente` | Dígito no está en el número |

Algoritmo en dos pasadas: primero marca correctos, luego presentes sin reutilizar posiciones.

#### UX teclado (Bug #9)

| Método | Qué hace |
|--------|----------|
| `@ViewChildren('inputDigito')` | Referencias a los 5 inputs |
| `onDigitoInput` | Un solo dígito; foco al siguiente |
| `onDigitoKeydown` | Backspace en vacío → borra anterior y foco atrás |
| `focusearInput(0)` | Tras confirmar intento, vuelve al primer casillero |

HTML debe tener `#inputDigito`, `(input)="onDigitoInput(...)"`, `(keydown)="onDigitoKeydown(...)"`.

#### Puntaje al ganar

```typescript
puntosObtenidos = MAX_INTENTOS + 1 - intentos.length;
```

Menos intentos usados = más puntos.

---

### 7.3 Resultados — `src/app/components/resultados/resultados.ts`

```typescript
const juegos = ['ahorcado', 'mayor-menor', 'preguntados', 'numberdle'];
for (const juego of juegos) {
  puntajesPorJuego[juego] = await puntajesService.obtenerPorJuego(juego);
}
```

- Carga 4 rankings desde `puntajesTabla`.
- `cdr.detectChanges()` tras el async.
- Template: una card/tabla por juego (mejor puntaje arriba).

---

### 7.4 Checklist Sprint 4

| Archivo | Revisá |
|---------|--------|
| `environment.ts` | API key |
| `trivia.ts` + `trivia-imagenes.ts` | HTTP + imágenes |
| `preguntados.ts` + `.html` | Trivia UI |
| `numberdle.ts` + `.html` | Wordle numérico + foco |
| `resultados.ts` + `.html` | 4 tablas ranking |

---

## 8. Capa transversal

### 8.1 Alerts — `src/app/components/alerts/`

Diálogo Material reutilizable:

- `MAT_DIALOG_DATA` — textos opcionales.
- `dialogRef.close(false)` → Seguir jugando.
- `dialogRef.close(true)` → Salir.

Usado por `juegoActivoGuard`.

### 8.2 Error 404 — `src/app/components/error/error.ts`

Ruta `**` en `app.routes.ts` captura URLs inexistentes.

### 8.3 Componente legacy `navbar/`

Existe carpeta `components/navbar/` antigua. La app usa **`nav-bar/`** (con guión). No confundir.

### 8.4 Change detection — cuándo `detectChanges()`

Se usa manualmente cuando:

- Llegan datos por `subscribe` / `async` y la vista no se actualiza sola.
- Ejemplos: Home, NavBar, MayorMenor, Chat (antes de signals), Resultados.

Con **signals** (`chat` mensajes), el template `mensajes()` se actualiza automáticamente.

### 8.5 Control flow en templates

Angular 17+ en este proyecto:

```html
@if (condicion) { ... } @else { ... }
@for (item of lista; track item.id) { ... } @empty { ... }
```

No se usa `*ngIf` / `*ngFor` en código nuevo.

---

## 9. Supabase — tablas y flujos

### Tablas

#### `usuariosTabla`

| Columna | Uso |
|---------|-----|
| email | PK lógica, enlace con Auth |
| nombre, apellido, edad | Perfil en registro |

#### `puntajesTabla`

| Columna | Uso |
|---------|-----|
| email_usuario | Quién jugó |
| juego | Identificador string |
| puntos | Score |
| tiempo_segundos | Opcional (ahorcado, numberdle) |
| fecha | Timestamp automático |

#### `chatTabla`

| Columna | Uso |
|---------|-----|
| email_usuario, nombre_usuario | Autor |
| mensaje | Texto |
| fecha | Orden cronológico |

### Realtime chat

1. En Supabase Dashboard → Database → Replication: activar `chatTabla`.
2. En código el filtro usa `table: 'chattabla'` (Postgres guarda nombres en minúsculas).
3. INSERT en tabla → callback agrega mensaje (si no llegó ya por `.select()`).

### RLS

Si el chat carga vacío pero insert “funciona”, revisar **Row Level Security** y policies de SELECT/INSERT para usuarios autenticados.

---

## 10. Flujos de usuario completos

### Registro

```
/registro → form válido → Auth signUp → INSERT usuariosTabla → login → Home
```

### Login

```
/login → signInWithPassword → sesion$ emite → NavBar/Home muestran usuario
```

### Jugar y guardar puntaje

```
Home → /juegos/ahorcado → jugar → terminarPartida → INSERT puntajesTabla
```

### Salir de partida en curso

```
Clic Home con partida activa → juegoActivoGuard → Alerts → Salir? → sí → navega
```

### Chat

```
/chat → inicializar (histórico + Realtime) → escribir → enviar → INSERT + signal → scroll
```

### Ver rankings

```
/resultados → 4 × obtenerPorJuego → tablas ordenadas por puntos
```

---

## 11. Ejecutar, testear y desplegar

### Desarrollo

```bash
npm install
npm start
# http://localhost:4200
```

### Build producción

```bash
ng build
```

Salida configurada hacia `public/` (según `angular.json`).

### Firebase Hosting

`firebase.json`:

```json
"rewrites": [{ "source": "**", "destination": "/index.html" }]
```

Todas las rutas de la SPA van a `index.html` (necesario para `/juegos/ahorcado`, etc.).

### Tests

```bash
ng test --watch=false --browsers=ChromeHeadless --code-coverage
```

Regla del curso: patrón **AAA** en `*.spec.ts`, cobertura > 0%.

---

## 12. Estado de bugs y mejoras

### Resueltos

| # | Tema |
|---|------|
| 1 | Login rápido solo `patchValue` + `type="button"` |
| 2 | Chat: signals + scroll + mensaje visible al enviar (`.select()`) |
| 3 | Ahorcado: SVG + puntos al final |
| 4 | Mayor o Menor: 3 vidas + leyenda lateral |
| 5 | `MatDialog` Alerts en lugar de `confirm()` |
| 9 | Numberdle: foco entre inputs + Backspace |

### Opcionales / pulido

| # | Tema |
|---|------|
| 6 | Centralizar `usuario$` (menos `detectChanges` en Home/NavBar) |
| 8 | Mover URL/key de Supabase a `environment.ts` |
| — | `provideAnimationsAsync()` en `app.config.ts` |
| — | Actualizar `PROMPT-PROYECTO.md` §13 |
| — | TODO en `supabase.ts`: `obtenerUsuarioPorEmail` |

---

## 13. Glosario

| Término | Significado aquí |
|---------|------------------|
| **SPA** | Una sola página HTML; el router cambia “pantallas” |
| **Standalone** | Componente autónomo con `imports: [...]` |
| **Lazy load** | Cargar código bajo demanda al navegar |
| **Guard** | Función que permite/bloquea rutas |
| **BehaviorSubject** | Observable con valor actual (sesión, usuario) |
| **signal** | Estado reactivo de Angular 16+ |
| **Realtime** | Supabase notifica cambios en BD sin refrescar |
| **Reactive Forms** | FormGroup/FormControl en Login y Registro |
| **Template-driven** | ngModel en Chat |
| **BEM** | Convención CSS `bloque__elemento--modificador` |
| **JuegoActivable** | Interfaz `partidaActiva()` para CanDeactivate |
| **CanActivateFn** | Guard al entrar a ruta |
| **CanDeactivateFn** | Guard al salir de ruta |

---

## Mapa rápido: “quiero entender X” → abrí Y

| Quiero entender… | Archivo principal |
|------------------|---------------------|
| Cómo arranca la app | `main.ts`, `app.config.ts`, `app.ts` |
| Rutas y guards | `app.routes.ts`, `auth-guards.ts`, `juego-activo-guard.ts` |
| Login/registro | `login.ts`, `registro.ts`, `supabase.ts` |
| Barra y home | `nav-bar.ts`, `home.ts` |
| Ahorcado | `ahorcado.ts`, `ahorcado.html` |
| Mayor o Menor | `mayor-menor.ts`, `carta.ts` |
| Chat en vivo | `services/chat.ts`, `components/chat/chat.ts` |
| GitHub perfil | `github.ts`, `quien-soy.ts` |
| Trivia | `trivia.ts`, `preguntados.ts` |
| Numberdle | `numberdle.ts`, `numberdle.html` |
| Rankings | `resultados.ts`, `puntaje.ts` |
| Diálogo salir | `alerts.ts`, `juego-activo-guard.ts` |

---

*Documentación generada para estudio y defensa del TP. Mantener sincronizada con el código al agregar features.*
