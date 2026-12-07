import { Component, computed, inject, linkedSignal, signal } from '@angular/core'
import { InputNumber } from 'primeng/inputnumber'
import { BudgetService } from '../budget-service'
import { form, FormField } from '@angular/forms/signals'
import { BudgetInputModel } from '../budget.model'
import { Dialog } from 'primeng/dialog'
import { ButtonDirective } from 'primeng/button'
import { CurrencyPipe } from '@angular/common'
import { firstValueFrom } from 'rxjs'
import { MessageService } from 'primeng/api'

@Component({
  imports: [InputNumber, FormField, Dialog, ButtonDirective, CurrencyPipe],
  selector: 'app-budget-input',
  styleUrl: './budget-input.scss',
  templateUrl: './budget-input.html',
})
export class BudgetInput {
  budgetService = inject(BudgetService)
  messageService = inject(MessageService)
  formVisible = signal(false)

  budget = computed(() => this.budgetService.budgetResource.value()?.amount ?? 0)

  budgetModel = linkedSignal<BudgetInputModel>(() => ({
    amount: this.budgetService.budgetResource.value()?.amount ?? 0,
  }))

  budgetForm = form(this.budgetModel)

  async save() {
    const field = this.budgetForm.amount()

    if (!field.dirty() || field.invalid()) return

    try {
      await firstValueFrom(this.budgetService.saveBudget(field.value()))

      this.budgetService.budgetResource.reload()
      this.formVisible.set(false)
    } catch {
      this.messageService.add({
        severity: 'error',
        summary: 'Erreur',
        detail: 'La mise à jour du budget a échoué',
      })
    }
  }
}
