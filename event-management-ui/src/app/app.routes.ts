import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home').then((m) => m.HomeComponent),
  },
  {
    path: 'category/:type',
    loadComponent: () =>
      import('./pages/category/category').then((m) => m.CategoryComponent),
  },
  {
    path: 'event/:id',
    loadComponent: () =>
      import('./pages/event-details/event-details').then((m) => m.EventDetailsComponent),
  },
  {
    path: 'checkout/:eventId',
    loadComponent: () =>
      import('./pages/checkout/checkout').then((m) => m.CheckoutComponent),
  },
  {
    path: 'my-tickets',
    loadComponent: () =>
      import('./pages/my-tickets/my-tickets').then((m) => m.MyTicketsComponent),
  },


  {
    path: 'search',
    loadComponent: () =>
      import('./pages/search/search').then(m => m.SearchComponent),
  },

  { path: '**', redirectTo: '' },
];
