import { Component, computed, inject } from '@angular/core'
import { MeterGroupModule } from 'primeng/metergroup';
import { ExpenseService } from '../../expense/expense-service';
import { MonthStore } from '../../shared/month-store';

interface MeterItem {
  label: string
  value: number
  color: string
}

const COLORS = [
  'var(--p-indigo-500)',
  'var(--p-teal-500)',
  'var(--p-orange-500)',
  'var(--p-pink-500)',
  'var(--p-cyan-500)',
  'var(--p-amber-500)'
]

@Component({
  imports: [MeterGroupModule],
  selector: 'app-budget-dashboard',
  styleUrl: './budget-dashboard.scss',
  templateUrl: './budget-dashboard.html',
})
export class BudgetDashboard {
  expenseService = inject(ExpenseService)
  monthStore = inject(MonthStore)

  expenses = this.expenseService.getExpenses()

  readonly monthExpenses = computed(() =>
    this.expenses.value().filter((e) => e.date.startsWith(this.monthStore.monthKey())),
  )

  readonly total = computed(() =>
    this.monthExpenses().reduce((sum, e) => sum + e.amount, 0),
  )

  readonly totalByCategory = computed(() => {
    const totals: MeterItem[] = []

    for (const e of this.monthExpenses()) {
      const existing = totals.find((t) => t.label === e.category.name)

      if (existing) {
        existing.value += e.amount
      } else {
        totals.push({
          label: e.category.name,
          value: e.amount,
          color: COLORS[totals.length % COLORS.length] // temporaire : ajouter une couleur aux catégories dans le backend
        })
      }
    }

    return totals
  })
}
