import { Routes } from '@angular/router';
import { AuthLayout } from './layouts/auth-layout/auth-layout';
import { AppLayout } from './layouts/app-layout/app-layout';

export const routes: Routes = [
  // ── Auth layout ─────────────────────────────────────────
  {
    path: '',
    component: AuthLayout,
    children: [
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full',
      },
      {
        path: 'login',
        loadComponent: () => import('./components/login/login').then((m) => m.Login),
      },
      {
        path: 'register',
        loadComponent: () => import('./components/customers/customers').then((m) => m.Customers),
      },
    ],
  },

  // ── App layout ───────────────────────────────────────────
  {
    path: 'app',
    component: AppLayout,
    // TODO: ajouter AuthGuard pour protéger ces routes
    // canActivate: [AuthGuard],
    children: [
      {
        path: '',
        redirectTo: 'shop',
        pathMatch: 'full',
      },
      {
        path: 'shop',
        loadComponent: () => import('./components/shop/shop').then((m) => m.Shop),
      },
      {
        path: 'cart',
        loadComponent: () => import('./components/cart/cart').then((m) => m.Cart),
      },
      {
        path: 'order',
        loadComponent: () => import('./components/order/order').then((m) => m.Order),
      },
    ],
  },

  // ── Fallback ─────────────────────────────────────────────
  {
    path: '**',
    redirectTo: 'login',
  },
];
