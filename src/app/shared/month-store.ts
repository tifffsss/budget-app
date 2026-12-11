import { computed, Service, signal } from '@angular/core'

@Service()
export class MonthStore {
  readonly selectedMonth = signal(new Date())
  readonly monthKey = computed(() => {
    const date = this.selectedMonth()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    // format de date des dépenses : 2026-12-02
    return `${date.getFullYear()}-${month}`
  })
}
