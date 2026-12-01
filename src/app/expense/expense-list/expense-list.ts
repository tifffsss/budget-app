import { Component, inject, signal } from '@angular/core'
import { ButtonDirective } from 'primeng/button'
import { ProgressSpinnerModule } from 'primeng/progressspinner'
import { ExpenseService } from '../expense-service'
import { ExpenseCard } from '../expense-card/expense-card'
import { RouterLink } from '@angular/router';
import { ExpenseTotal } from '../expense-total/expense-total'

@Component({
  imports: [ButtonDirective, ProgressSpinnerModule, ExpenseCard, RouterLink, ExpenseTotal],
  selector: 'app-expense-list',
  styleUrl: './expense-list.scss',
  templateUrl: './expense-list.html',
})
export class ExpenseList {
    readonly expenses = inject(ExpenseService).loadExpenses()
}
