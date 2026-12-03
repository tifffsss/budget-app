import { Component, computed, inject } from '@angular/core'
import { ButtonDirective } from 'primeng/button'
import { ProgressSpinnerModule } from 'primeng/progressspinner'
import { ExpenseService } from '../expense-service'
import { ExpenseCard } from '../expense-card/expense-card'
import { RouterLink } from '@angular/router'
import { ExpenseTotal } from '../expense-total/expense-total'
import { MonthStore } from '../../shared/month-store'

@Component({
  imports: [ButtonDirective, ProgressSpinnerModule, ExpenseCard, RouterLink, ExpenseTotal],
  selector: 'app-expense-list',
  styleUrl: './expense-list.scss',
  templateUrl: './expense-list.html',
})
export class ExpenseList {
  monthStore = inject(MonthStore)
  readonly expenses = inject(ExpenseService).getExpenses()

  // monthKey() au format 2012-12 et dates des dépenses 2012-12-09
  readonly monthExpenses = computed(() =>
    this.expenses.value().filter((e) => e.date.startsWith(this.monthStore.monthKey())),
  )
}
