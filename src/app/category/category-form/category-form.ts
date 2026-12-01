import { Component, inject, input, linkedSignal, output, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CategoryService } from '../category-service';
import { form, FormField, FormRoot, minLength, required } from '@angular/forms/signals';
import { CategoryInput } from '../category.model';
import { firstValueFrom } from 'rxjs';
import { MessageService } from 'primeng/api';
import { Card } from 'primeng/card'
import { InputTextModule } from 'primeng/inputtext'
import { SelectModule } from 'primeng/select'
import { ButtonDirective } from 'primeng/button'
import { ProgressSpinnerModule } from 'primeng/progressspinner'

@Component({
  imports: [FormField, FormRoot, Card, InputTextModule, ButtonDirective, ProgressSpinnerModule, SelectModule],
  selector: 'app-category-form',
  styleUrl: './category-form.scss',
  templateUrl: './category-form.html',
})
export class CategoryForm {
  categoryService = inject(CategoryService)
  messageService = inject(MessageService)
  router = inject(Router)

  readonly icons = [
    { value: 'pi pi-shopping-cart', label: 'Courses' },
    { value: 'pi pi-home',          label: 'Maison' },
    { value: 'pi pi-car',           label: 'Transport' },
    { value: 'pi pi-ticket',        label: 'Sorties' },
    { value: 'pi pi-file',          label: 'Factures' },
    { value: 'pi pi-sync',          label: 'Abonnements' },
    { value: 'pi pi-heart',         label: 'Santé' },
    { value: 'pi pi-gift',          label: 'Cadeaux' },
    { value: 'pi pi-book',          label: 'Éducation' },
    { value: 'pi pi-briefcase',     label: 'Travail' },
    { value: 'pi pi-globe',         label: 'Voyages' },
    { value: 'pi pi-mobile',        label: 'Téléphone' },
    { value: 'pi pi-wifi',          label: 'Internet' },
    { value: 'pi pi-bolt',          label: 'Énergie' },
    { value: 'pi pi-tag',           label: 'Autre' },
  ];

  closed = output<void>()
  categories = this.categoryService.getCategories()
  deleting = signal(false)
  categoryId = input<number>()

  categoryResource = this.categoryService.getCategory(() => this.categoryId())

  categoryModel = linkedSignal<CategoryInput>(() => {
    const category = this.categoryResource.value()
    return {
      name: category?.name ?? '',
      icon: category?.icon ?? '',
    }
  })

  categoryForm = form(
    this.categoryModel,
    (schema) => {
      required(schema.name, { message: 'Le titre est requis' })
      minLength(schema.name, 3, { message: 'Le titre doit faire minimum 3 caractères' })
      required(schema.icon, { message: 'L\'icon est requis' })
    },
    {
      submission: {
        action: async (field) => {
          const category = field().value()
          const categoryId = this.categoryId()

          try {
            if (categoryId) {
              await firstValueFrom(this.categoryService.updateCategory(categoryId, category))
            } else {
              await firstValueFrom(this.categoryService.createCategory(category))
            }
          } catch {
            return { kind: 'server', message: 'La sauvegarde de la catégorie a échoué' }
          }

          this.messageService.add({
            severity: 'success',
            summary: categoryId ? 'Modifié' : 'Créé',
            detail: categoryId ? 'Catégorie modifiée avec succès' : 'Catégorie créée avec succès',
          })
          this.closed.emit()
          return undefined
        },
      },
    },
  )
}
