import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Estado de plataforma · Video AI Factory',
    loadComponent: () =>
      import('./features/home/home.component').then((module) => module.HomeComponent),
  },
  { path: '**', redirectTo: '' },
];
