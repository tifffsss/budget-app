import { Routes } from '@angular/router'
import { authGuard } from './auth/auth-guard'
import { guestGuard } from './auth/guest-guard'

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'expenses',
    pathMatch: 'full',
  },
  {
    path: 'auth',
    canActivate: [guestGuard],
    loadComponent: () => import('./auth/auth-form/auth-form').then((m) => m.AuthForm),
  },
  {
    path: 'expenses',
    loadComponent: () => import('./expense/expense-list/expense-list').then((m) => m.ExpenseList),
  },
  {
    path: 'expenses/create',
    loadComponent: () => import('./expense/expense-form/expense-form').then((m) => m.ExpenseForm),
  },
  {
    path: 'expenses/:expenseId/edit',
    loadComponent: () => import('./expense/expense-form/expense-form').then((m) => m.ExpenseForm),
  },
  {
    path: 'categories',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./category/category-list/category-list').then((m) => m.CategoryList),
  },
  {
    path: 'budget',
    loadComponent: () =>
      import('./budget/budget-dashboard/budget-dashboard').then((m) => m.BudgetDashboard),
  },
]
