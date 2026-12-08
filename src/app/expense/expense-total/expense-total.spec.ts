import { ComponentFixture, TestBed } from '@angular/core/testing'
import { ExpenseTotal } from './expense-total'
import { testProviders } from '../../../testing/test-providers'
import { BudgetService } from '../../budget/budget-service'
import { createFakeBudgetService } from '../../../testing/fake-budget-service'


describe('ExpenseTotal', () => {
  let component: ExpenseTotal
  let fixture: ComponentFixture<ExpenseTotal>
  let fakeBudgetService: ReturnType<typeof createFakeBudgetService>

  beforeEach(async () => {
    fakeBudgetService = createFakeBudgetService(2000)

    await TestBed.configureTestingModule({
      imports: [ExpenseTotal],
      providers: [
        ...testProviders,
        { provide: BudgetService, useValue: fakeBudgetService },
      ]
    }).compileComponents()

    fixture = TestBed.createComponent(ExpenseTotal)
    component = fixture.componentInstance

    fixture.componentRef.setInput('expenses', [
      {
        id: '1',
        label: 'Les paniers',
        amount: 82,
        date: '2026-12-01',
        category: { id: '1', name: 'Courses', icon: 'pi pi-shopping-cart' },
      },
    ])

    await fixture.whenStable()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })

  it('should compute the total of expenses', () => {
    fixture.componentRef.setInput('expenses', [
      {
        id: '1',
        label: 'Pain',
        amount: 2,
        date: '2026-12-01',
        category: { id: '1', name: 'Courses', icon: 'pi pi-shopping-cart' },
      },
      {
        id: '2',
        label: 'Cinéma',
        amount: 12,
        date: '2026-12-02',
        category: { id: '2', name: 'Sorties', icon: 'pi pi-ticket' },
      },
    ])

    expect(component.total()).toBe(14)
  })

  it('should compute the remaining budget', () => {
    fakeBudgetService.budget.set({ amount: 100, month: '2026-12', isSet: true })
    // dépense de 82 € dans le beforeEach
    expect(component.restant()).toBe(18)
  })

  it('should show 0% progress when no budget is set', () => {
    fakeBudgetService.budget.set({ amount: 0, month: '2026-12', isSet: false })
    expect(component.progress()).toBe('0%')
  })
})
