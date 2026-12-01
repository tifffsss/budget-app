import { Component, inject, signal } from '@angular/core'
import { ButtonDirective } from 'primeng/button'
import { Dialog } from 'primeng/dialog'
import { ProgressSpinnerModule } from 'primeng/progressspinner'
import { CategoryService } from '../category-service'
import { CategoryForm } from '../category-form/category-form'
import { TitleCasePipe } from '@angular/common'

@Component({
  imports: [ButtonDirective, Dialog, ProgressSpinnerModule, CategoryForm, TitleCasePipe],
  selector: 'app-category-list',
  styleUrl: './category-list.scss',
  templateUrl: './category-list.html',
})
export class CategoryList {
  readonly categories = inject(CategoryService).loadCategories()
  readonly formVisible = signal(false)
}
