import { inject, Service } from '@angular/core'
import { environment } from '../../environments/environment'
import { HttpClient, httpResource } from '@angular/common/http'
import { Budget } from './budget.model'
import { MonthStore } from '../shared/month-store'

@Service()
export class BudgetService {
  httpClient = inject(HttpClient)
  monthStore = inject(MonthStore)
  baseUrl = environment.apiUrl + '/budgets'

  budgetResource = httpResource<Budget>(() => `${this.baseUrl}/${this.monthStore.monthKey()}`)

  saveBudget(amount: number) {
    return this.httpClient.put<Budget>(`${this.baseUrl}/${this.monthStore.monthKey()}`, { amount })
  }
}
