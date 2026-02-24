import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', loadComponent: () => import('./pages/home/home').then(m => m.Home) },
    { path: 'rides', loadComponent: () => import('./pages/rides/rides').then(m => m.Rides) },
    { path: 'tickets', loadComponent: () => import('./pages/tickets/tickets').then(m => m.Tickets) },
    { path: 'checkout', loadComponent: () => import('./pages/checkout/checkout').then(m => m.Checkout) },
    { path: '**', redirectTo: '' },
];
