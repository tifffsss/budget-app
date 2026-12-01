import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment';
import { HttpClient, httpResource } from '@angular/common/http';
import { Category, CategoryInput } from './category.model';

@Service()
export class CategoryService {
    httpClient = inject(HttpClient)
    baseUrl = environment.apiUrl + '/categories'

    getCategories() {
        return this.httpClient.get<Category[]>(this.baseUrl)
    }

    loadCategories() {
        return httpResource<Category[]>(() => this.baseUrl, { defaultValue: [] })
    }

    getCategory(categoryId: () => number | undefined) {
        return httpResource<Category>(() => {
        const id = categoryId()
        return id ? `${this.baseUrl}/${categoryId()}` : undefined
        })
    }

    createCategory(category: CategoryInput) {
        return this.httpClient.post<Category>(this.baseUrl, category)
    }

    updateCategory(categoryId: number, category: CategoryInput) {
        return this.httpClient.put<Category>(`${this.baseUrl}/${categoryId}`, category)
    }

    deleteCategory(categoryId: number) {
        return this.httpClient.delete(`${this.baseUrl}/${categoryId}`)
    }
}
