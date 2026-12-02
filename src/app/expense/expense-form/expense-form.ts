import { Component, inject, input, linkedSignal, signal } from '@angular/core'
import { form, FormField, FormRoot, min, minLength, required } from '@angular/forms/signals'
import { finalize, firstValueFrom } from 'rxjs'
import { InputTextModule } from 'primeng/inputtext'
import { SelectModule } from 'primeng/select'
import { ButtonDirective } from 'primeng/button'
import { ProgressSpinnerModule } from 'primeng/progressspinner'
import { ExpenseInput } from '../expense.model'
import { MessageService } from 'primeng/api'
import { ExpenseService } from '../expense-service'
import { CategoryService } from '../../category/category-service'
import { toSignal } from '@angular/core/rxjs-interop'
import { Card } from 'primeng/card'
import { Router, RouterLink } from '@angular/router'

@Component({
  imports: [
    InputTextModule,
    SelectModule,
    ProgressSpinnerModule,
    FormField,
    FormRoot,
    ButtonDirective,
    Card,
    RouterLink,
  ],
  selector: 'app-expense-form',
  styleUrl: './expense-form.scss',
  templateUrl: './expense-form.html',
})
export class ExpenseForm {
  expenseService = inject(ExpenseService)
  categoryService = inject(CategoryService)
  messageService = inject(MessageService)
  router = inject(Router)

  expenseId = input<string>()
  /*
  // sans withComponentInputBinding dans appConfig providers, on utilise Activated route pour récupérer expenseId
  private route = inject(ActivatedRoute)
  expenseId = toSignal(this.route.paramMap.pipe(map((p) => p.get('expenseId') ?? undefined)))
  */

  categories = this.categoryService.getCategories()
  deleting = signal(false)

  expenseResource = this.expenseService.getExpense(() => this.expenseId())

  expenseModel = linkedSignal<ExpenseInput>(() => {
    const expense = this.expenseResource.value()

    return {
      label: expense?.label ?? '',
      amount: expense?.amount ?? 0,
      date: expense?.date ?? new Date().toISOString().slice(0, 10),
      categoryId: expense?.category?.id ?? '',
    }
  })

  expenseForm = form(
    this.expenseModel,
    (schema) => {
      required(schema.label, { message: 'Le titre est requis' })
      minLength(schema.label, 3, { message: 'Le titre doit faire minimum 3 caractères' })
      required(schema.amount, { message: 'Le montant est requis' })
      min(schema.amount, 0.1, { message: 'Le montant est requis' })
      required(schema.categoryId, { message: 'La catégorie est requise' })
    },
    {
      submission: {
        action: async (field) => {
          const expense = field().value()
          const expenseId = this.expenseId()

          try {
            if (expenseId) {
              await firstValueFrom(this.expenseService.updateExpense(expenseId, expense))
            } else {
              await firstValueFrom(this.expenseService.createExpense(expense))
            }
          } catch {
            return { kind: 'server', message: 'La sauvegarde de la dépense a échoué' }
          }

          this.messageService.add({
            severity: 'success',
            summary: expenseId ? 'Modifié' : 'Créé',
            detail: expenseId ? 'Dépense modifiée avec succès' : 'Dépense créée avec succès',
          })

          void this.router.navigate(['/'])
          return undefined
        },
      },
    },
  )

  deleteExpense() {
    const expenseId = this.expenseId()

    if (expenseId) {
      this.deleting.set(true)
      this.expenseService
        .deleteExpense(expenseId)
        .pipe(finalize(() => this.deleting.set(false)))
        .subscribe({
          next: () => {
            this.messageService.add({
              severity: 'success',
              summary: 'Supprimé',
              detail: 'Dépense supprimée avec succès',
            })
            void this.router.navigate(['/'])
          },
          error: () => {
            this.messageService.add({
              severity: 'error',
              summary: 'Erreur',
              detail: 'La suppression a échoué',
            })
          },
        })
    }
  }
}
