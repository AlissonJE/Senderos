# Senderos · Rutas en Angular 22

Proyecto del taller «Rutas en Angular 22»: la app de un club de montaña con el estado final del **nivel 11**.

## Requisitos
- Node.js ^22.22.3, ^24.15.0 o ^26.0.0 (`node --version`)
- Angular CLI 22: `npm i -g @angular/cli`

## Comandos
```bash
npm install
ng serve                # http://localhost:4200
ng test --watch=false   # 18 pruebas con Vitest
ng build                # dist/senderos
```

## Qué contiene (nivel → pieza)
| Nivel | Dónde está |
|---|---|
| 02 Modelos | `src/app/modelos`, `src/app/datos/senderos.ts` |
| 03 Componentes | `componentes/tarjeta-sendero`, `paginas/inicio` |
| 04 Servicios | `servicios/` (`Favoritos`, `Catalogo`, `Sesion`, `Salidas`) con `@Service()` y signals |
| 05 Rutas | `app.routes.ts`, menú en `app.html`, 404 y redirección `/inicio` |
| 06 Parámetros | `senderos/:id`, `?dificultad=` con `withComponentInputBinding()` |
| 07 Hijas y diferida | pestañas Resumen / Opiniones / Planear, `loadComponent`, `loadChildren` (admin) |
| 08 Guards | `guardas/sesion-guard.ts`, `paginas/login` con `?volver=` |
| 09 HTTP y resolvers | `Catalogo` con `httpResource`, `resolvers/sendero-resolver.ts`, `public/datos/senderos.json` |
| 10 Formularios | `planear` con Signal Forms y `guardas/cambios-guard.ts` (canDeactivate) |
| 11 Pruebas y build | `*.spec.ts`, `ng build` con `planear`, `opiniones` y `admin` diferidos |

## Lo que te toca a ti (sesión 7 «Hazlo tú» y reto final)
Modelo `Refugio`, tarjeta de refugio, servicio `Mochila`, página «Acerca del club»,
guía de seguridad, pestaña Mapa/Fotos, función beta con `canMatch`, contacto y el
reto Senderos 2.0. Hazlos tú en este proyecto y guarda tu evidencia.
