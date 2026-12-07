import { ComponentFixture, TestBed } from '@angular/core/testing'
import { ExpenseTotal } from './expense-total'
import { testProviders } from '../../../testing/test-providers'

describe('ExpenseTotal', () => {
  let component: ExpenseTotal
  let fixture: ComponentFixture<ExpenseTotal>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseTotal],
      providers: testProviders,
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
})
