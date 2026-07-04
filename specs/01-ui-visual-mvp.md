# SPEC 01 — UI visual MVP de Arcade Vault

> **Estado:** Implemantado
> **Depende de:** Ninguno
> **Fecha:** 2026-07-04
> **Objetivo:** Portar las 5 pantallas visuales de las plantillas HTML/JSX (biblioteca, detalle, reproductor, login, salón de la fama) a Next.js App Router con TypeScript y Tailwind v4, sin implementar lógica de juego real.

## Alcance

**Incluye:**

- Ruta `/` (Biblioteca): grid de juegos, buscador, filtro por categoría.
- Ruta `/juegos/[id]` (Detalle): info del juego, tabla de mejores puntuaciones, botón jugar.
- Ruta `/juegos/[id]/jugar` (Reproductor): HUD (puntaje/vidas/nivel), pantalla CRT con animación de puntaje falsa, pausa, modal de fin de juego con guardado de puntaje.
- Ruta `/login` (Auth): tabs iniciar sesión / crear cuenta, botón invitado, botones sociales decorativos.
- Ruta `/salon-fama` (Salón de la Fama): tabs por juego, podio top 3, tabla de ranking, fila "tu mejor marca" si hay sesión.
- `Nav` global (desktop + menú móvil) y footer, en `app/layout.tsx`.
- Datos mock en `app/data.ts` (8 juegos, categorías, generador de leaderboard falso).
- Persistencia en `localStorage` (sesión de usuario, puntajes guardados) igual que el template.
- Estilos portados de `styles.css` como CSS global, conviviendo con Tailwind v4.
- Fuentes (Press Start 2P, Courier Prime, JetBrains Mono) vía `next/font/google`.
- Covers de juegos con clases CSS de gradiente (sin imágenes).

**Fuera de alcance (para specs futuros):**

- Lógica real de cualquier juego (colisiones, física, controles).
- Backend/DB real, autenticación real, API de puntajes.
- Login social funcional (Google/GitHub).
- Multiplayer.
- Versión responsive/táctil avanzada más allá de lo que ya trae el template.

## Modelo de datos

`app/data.ts` — mismos datos mock del template, tipados:

```ts
export type GameCategory = "ARCADE" | "PUZZLE" | "SHOOTER" | "VERSUS";

export type Game = {
  id: string;
  title: string;
  short: string;
  long: string;
  cat: GameCategory;
  cover: string; // clase CSS del gradiente, ej. "cover-bricks"
  color: "cyan" | "magenta" | "green" | "yellow";
  best: number;
  plays: string;
};

export const GAMES: Game[];
export const CATS: ("TODOS" | GameCategory)[];

export type ScoreRow = { rank: number; name: string; score: number; date: string };
export function seededScores(seed: number, count?: number): ScoreRow[];
```

Persistencia en `localStorage`:

- `av_user` → `{ name: string } | null`.
- `av_scores` → `Array<{ game: string; score: number; name: string; at: number }>`.

Estado de ruta pasa a ser real (Next routing), no hash — se elimina el patrón `route`/`navigate` del template.

## Plan de implementación

1. Configurar fuentes con `next/font/google` (Press Start 2P, Courier Prime, JetBrains Mono) y portar `styles.css` a `app/globals.css`, conviviendo con Tailwind v4.
2. Crear `app/data.ts` con `GAMES`, `CATS` y `seededScores` tipados en TS.
3. Crear componente `Nav` (desktop + panel móvil) y wirearlo en `app/layout.tsx` junto al footer.
4. Implementar ruta `/` (Biblioteca): hero, buscador, chips de categoría, grid de `GameCard` con tilt hover.
5. Implementar ruta `/juegos/[id]` (Detalle): cover, tags, descripción, stat-strip, botón jugar/volver, leaderboard lateral con `seededScores`.
6. Implementar ruta `/juegos/[id]/jugar` (Reproductor): HUD, pantalla CRT con animación de puntaje falsa, pausa, botón fin, modal de fin de juego con input de nombre y guardado en `localStorage` (`av_scores`).
7. Implementar ruta `/login` (Auth): tabs iniciar sesión/crear cuenta, botón invitado, botones sociales decorativos, guarda sesión en `localStorage` (`av_user`) y redirige a `/`.
8. Implementar ruta `/salon-fama`: tabs por juego, podio top 3, tabla de ranking, fila "tu mejor marca" si hay sesión activa.
9. Conectar estado de sesión global (leer/escribir `av_user`) entre `Nav`, `/login`, `/juegos/[id]/jugar` y `/salon-fama`, incluyendo botón de cerrar sesión.

## Criterios de aceptación

- [ ] `/` muestra grid de 8 juegos, buscador filtra por título, chips filtran por categoría.
- [ ] `/juegos/[id]` muestra info del juego correcto y tabla de mejores puntuaciones (10 filas).
- [ ] Botón "Jugar" en detalle navega a `/juegos/[id]/jugar`.
- [ ] `/juegos/[id]/jugar` incrementa el puntaje automáticamente mientras no está en pausa ni terminado.
- [ ] Botón "Pausa" detiene el incremento de puntaje y muestra overlay "EN PAUSA".
- [ ] Botón "Fin" abre modal de fin de juego con puntaje final.
- [ ] Guardar puntaje en el modal escribe en `localStorage` (`av_scores`) y muestra confirmación.
- [ ] `/login` permite iniciar sesión (cualquier usuario/contraseña), crear cuenta, o entrar como invitado, guardando sesión en `localStorage` (`av_user`) y redirigiendo a `/`.
- [ ] Con sesión activa, `Nav` muestra el nombre del usuario y permite cerrar sesión.
- [ ] `/salon-fama` muestra podio top 3 y tabla de ranking por cada uno de los 8 juegos (tabs).
- [ ] Con sesión activa, `/salon-fama` muestra fila "tu mejor marca" al final de la tabla.
- [ ] La app compila y navega entre las 5 rutas sin errores en consola.

## Decisiones

- **Sí:** rutas reales de Next App Router en vez de hash-routing. Mejor encaje con el framework, SEO y navegación nativa.
- **No:** router propio con `location.hash`. Innecesario teniendo App Router.
- **Sí:** animación de puntaje falsa en el reproductor. El MVP pide "solo visual" pero la sensación de juego jugable es parte del valor de la demo.
- **No:** lógica de juego real (colisiones, física). Cada juego merece su propio spec.
- **Sí:** `localStorage` para sesión y puntajes. Igual que el template, suficiente para MVP visual, sin backend.
- **No:** backend/DB real. Fuera de alcance de este spec.
- **Sí:** portar `styles.css` como CSS global casi literal. Preserva el diseño ya validado, conviviendo con Tailwind v4.
- **Sí:** `next/font/google` en vez de `<link>` externo. Mismas tipografías, self-hosted, sin dependencia de red en runtime.
- **Sí:** covers con clases CSS de gradiente, sin imágenes. No hay assets de imagen disponibles.
- **Sí:** datos mock en `app/data.ts` (dentro de la carpeta `app`), como base de lo que eventualmente será la base de datos real.
- **No:** login social funcional (Google/GitHub). Solo botones decorativos, sin integración real.

## Riesgos

| Riesgo                                                              | Mitigación                                                                                   |
| -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Lectura de `localStorage` en Server Components causa mismatch de hidratación | Leer `localStorage` solo en Client Components (`"use client"`), con estado inicial neutro y `useEffect`. |
| `localStorage` deshabilitado (modo privado)                          | La app sigue funcionando; sesión/puntajes simplemente no persisten entre recargas.            |

## Qué **no** incluye este spec

- Lógica real de cualquier juego (colisiones, física, controles jugables).
- Backend, base de datos o API real de puntajes/usuarios.
- Autenticación real o login social funcional (Google/GitHub).
- Multiplayer.
- Optimizaciones táctiles/responsive más allá de lo ya presente en el template.

Cada uno de estos, si se implementa, va en su propio spec.
