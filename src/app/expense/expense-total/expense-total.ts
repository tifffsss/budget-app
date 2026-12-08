import { Component, computed, inject, input } from '@angular/core'
import { Expense } from '../expense.model'
import { CurrencyPipe } from '@angular/common'
import { BudgetInput } from '../../budget/budget-input/budget-input'
import { BudgetService } from '../../budget/budget-service'

@Component({
  imports: [CurrencyPipe, BudgetInput],
  selector: 'app-expense-total',
  styleUrl: './expense-total.scss',
  templateUrl: './expense-total.html',
})
export class ExpenseTotal {
  expenses = input.required<Expense[]>()
  budgetService = inject(BudgetService)

  budget = computed(() => this.budgetService.budgetResource.value()?.amount ?? 0)
  total = computed(() => this.expenses().reduce((sum, e) => sum + e.amount, 0))
  progress = computed(() => {
    if (this.budget() <= 0) return '0%'
    return `${Math.min((this.total() / this.budget()) * 100, 100)}%`
  })
  restant = computed(() => this.budget() - this.total())
}
