export interface Category {
    id: string
    name: string
    icon: string
}

export type CategoryInput = Omit<Category, 'id'>;