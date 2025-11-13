import { Routes } from '@angular/router';

export const routes: Routes = [
	// Ruta raíz: carga perezosa (lazy) del módulo de inicio
	{ path: '', loadChildren: () => import('./modules/inicio/inicio.module').then(m => m.InicioModule) },

	// Ruta comodín: redirige a la página de inicio si no coincide ninguna ruta
	{ path: '**', redirectTo: '', pathMatch: 'full' }
];
