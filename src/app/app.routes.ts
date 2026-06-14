import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'auth', children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { path: 'login',    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent) },
      { path: 'register', loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent) }
  ]},
  { path: '', loadComponent: () => import('./layouts/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
    canActivate: [authGuard], children: [
      { path: 'dashboard', loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'quotes', children: [
          { path: '',        loadComponent: () => import('./features/quotes/quote-list/quote-list.component').then(m => m.QuoteListComponent) },
          { path: 'create',  loadComponent: () => import('./features/quotes/quote-create/quote-create.component').then(m => m.QuoteCreateComponent) },
          { path: ':id',     loadComponent: () => import('./features/quotes/quote-detail/quote-detail.component').then(m => m.QuoteDetailComponent) },
          { path: ':id/edit',loadComponent: () => import('./features/quotes/quote-edit/quote-edit.component').then(m => m.QuoteEditComponent) }
      ]},
      { path: 'proposals', children: [
          { path: '',        loadComponent: () => import('./features/proposals/proposal-list/proposal-list.component').then(m => m.ProposalListComponent) },
          { path: 'create',  loadComponent: () => import('./features/proposals/proposal-create/proposal-create.component').then(m => m.ProposalCreateComponent) },
          { path: ':id',     loadComponent: () => import('./features/proposals/proposal-detail/proposal-detail.component').then(m => m.ProposalDetailComponent) },
          { path: ':id/edit',loadComponent: () => import('./features/proposals/proposal-edit/proposal-edit.component').then(m => m.ProposalEditComponent) }
      ]},
      { path: 'policies', children: [
          { path: '',        loadComponent: () => import('./features/policies/policy-list/policy-list.component').then(m => m.PolicyListComponent) },
          { path: 'create',  loadComponent: () => import('./features/policies/policy-create/policy-create.component').then(m => m.PolicyCreateComponent) },
          { path: ':id',     loadComponent: () => import('./features/policies/policy-detail/policy-detail.component').then(m => m.PolicyDetailComponent) },
          { path: ':id/edit',loadComponent: () => import('./features/policies/policy-edit/policy-edit.component').then(m => m.PolicyEditComponent) }
      ]},
      { path: 'admin', children: [
          { path: '',      redirectTo: 'users', pathMatch: 'full' },
          { path: 'users', loadComponent: () => import('./features/admin/users/users.component').then(m => m.UsersComponent) }
      ]}
    ]
  },
  { path: '**', redirectTo: 'dashboard' }
];
