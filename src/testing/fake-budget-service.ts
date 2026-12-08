import { signal } from '@angular/core'
import { of } from 'rxjs'
import { Budget } from '../app/budget/budget.model'

export function createFakeBudgetService(amount = 2000) {
  const budget = signal<Budget | undefined>({ amount, month: '2026-12', isSet: true })

  return {
    // permet au test de changer le budget : fake.budget.set(...)
    budget,
    // imite l'httpResource : seules les méthodes utilisées par vos composants
    budgetResource: {
      value: budget,
      isLoading: signal(false),
      error: signal(undefined),
      reload: () => {},
    },
    saveBudget: (newAmount: number) =>
      of<Budget>({ amount: newAmount, month: '2026-12', isSet: true }),
  }
}