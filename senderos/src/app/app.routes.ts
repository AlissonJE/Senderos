import { Routes } from '@angular/router';
import { cambiosGuard } from './guardas/cambios-guard';
import { sesionGuard } from './guardas/sesion-guard';
import { DetalleSendero } from './paginas/detalle-sendero/detalle-sendero';
import { Resumen } from './paginas/detalle-sendero/resumen/resumen';
import { Inicio } from './paginas/inicio/inicio';
import { ListaSenderos } from './paginas/lista-senderos/lista-senderos';
import { Login } from './paginas/login/login';
import { MisFavoritos } from './paginas/mis-favoritos/mis-favoritos';
import { NoEncontrada } from './paginas/no-encontrada/no-encontrada';
import { senderoResolver } from './resolvers/sendero-resolver';

export const routes: Routes = [
  { path: '', component: Inicio, title: 'Senderos · Inicio' },
  { path: 'senderos', component: ListaSenderos, title: 'Todos los senderos' },
  {
    path: 'senderos/:id',
    component: DetalleSendero,
    title: 'Detalle del sendero',
    resolve: { sendero: senderoResolver },
    children: [
      { path: '', redirectTo: 'resumen', pathMatch: 'full' },
      { path: 'resumen', component: Resumen },
      {
        path: 'opiniones',
        loadComponent: () => import('./paginas/detalle-sendero/opiniones/opiniones'),
      },
      {
        path: 'planear',
        loadComponent: () =>
          import('./paginas/detalle-sendero/planear/planear').then((m) => m.Planear),
        canDeactivate: [cambiosGuard],
      },
    ],
  },
  { path: 'favoritos', component: MisFavoritos, title: 'Mis favoritos' },
  { path: 'login', component: Login, title: 'Acceso para guías' },
  {
    path: 'admin',
    canActivate: [sesionGuard],
    loadChildren: () => import('./admin/admin.routes'),
  },
  { path: 'no-encontrada', component: NoEncontrada, title: 'Página no encontrada' },
  { path: 'inicio', redirectTo: '', pathMatch: 'full' },
  { path: '**', component: NoEncontrada, title: 'Página no encontrada' },
];
