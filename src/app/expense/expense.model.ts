import { Category } from "../category/category.model"

export interface Expense {
    id: string
    label: string
    amount: number
    category: Category
    date: string
    createdAt: string
}

export type ExpenseInput = Omit<Expense, 'id' | 'createdAt' | 'category'> & {
  categoryId: string
}