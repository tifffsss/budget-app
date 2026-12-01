import { Component, input } from '@angular/core';
import { Expense } from '../expense.model';
import { Card } from 'primeng/card'
import { RouterLink } from '@angular/router'
import { CurrencyPipe, DatePipe } from '@angular/common'

@Component({
  imports: [RouterLink, Card, CurrencyPipe, DatePipe],
  selector: 'app-expense-card',
  styleUrl: './expense-card.scss',
  templateUrl: './expense-card.html',
})
export class ExpenseCard {
  expense = input.required<Expense>()
}
