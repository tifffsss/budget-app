import { ComponentFixture, TestBed } from '@angular/core/testing'
import { ExpenseCard } from './expense-card'
import { testProviders } from '../../../testing/test-providers'

describe('ExpenseCard', () => {
  let component: ExpenseCard
  let fixture: ComponentFixture<ExpenseCard>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseCard],
      providers: testProviders,
    }).compileComponents()

    fixture = TestBed.createComponent(ExpenseCard)
    component = fixture.componentInstance

    fixture.componentRef.setInput('expense', {
      id: '1',
      label: 'Les paniers',
      amount: 82,
      date: '2026-12-01',
      category: { id: '1', name: 'Courses', icon: 'pi pi-shopping-cart' },
    })

    await fixture.whenStable()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
