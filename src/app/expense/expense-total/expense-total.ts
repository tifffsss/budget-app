import { Component, computed, input } from '@angular/core'
import { Expense } from '../expense.model'
import { CurrencyPipe } from '@angular/common'

@Component({
  imports: [CurrencyPipe],
  selector: 'app-expense-total',
  styleUrl: './expense-total.scss',
  templateUrl: './expense-total.html',
})
export class ExpenseTotal {
  expenses = input.required<Expense[]>()

  // budget de base 2000€, à rendre dynamique
  budget = input(2000)
  total = computed(() => this.expenses().reduce((sum, e) => sum + e.amount, 0))
  progress = computed(() => `${Math.min((this.total() / this.budget()) * 100, 100)}%`)
}
