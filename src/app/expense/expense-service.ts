import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, httpResource } from '@angular/common/http';
import { Expense, ExpenseInput } from './expense.model';

@Service()
export class ExpenseService {
    httpClient = inject(HttpClient)
    baseUrl = environment.apiUrl + '/expenses'

    loadExpenses() {
        return httpResource<Expense[]>(() => this.baseUrl, { defaultValue: [] })
    }

    getExpense(expenseId: () => string | undefined) {
        return httpResource<Expense>(() => {
        const id = expenseId()
        return id ? `${this.baseUrl}/${expenseId()}` : undefined
        })
    }

    createExpense(expense: ExpenseInput) {
        return this.httpClient.post<Expense>(this.baseUrl, expense)
    }

    updateExpense(expenseId: string, expense: ExpenseInput) {
        return this.httpClient.put<Expense>(`${this.baseUrl}/${expenseId}`, expense)
    }

    deleteExpense(expenseId: string) {
        return this.httpClient.delete(`${this.baseUrl}/${expenseId}`)
    }
}
