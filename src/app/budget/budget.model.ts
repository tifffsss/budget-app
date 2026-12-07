export interface Budget {
  amount: number
  month: string
  isSet: boolean
}

export type BudgetInputModel = Omit<Budget, 'month' | 'isSet'>
