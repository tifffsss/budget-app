import { ComponentFixture, TestBed } from '@angular/core/testing'
import { BudgetInput } from './budget-input'
import { testProviders } from '../../../testing/test-providers'
import { BudgetService } from '../budget-service'
import { createFakeBudgetService } from '../../../testing/fake-budget-service'

describe('BudgetInput', () => {
  let component: BudgetInput
  let fixture: ComponentFixture<BudgetInput>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BudgetInput],
      providers: [
        ...testProviders,
        { provide: BudgetService, useValue: createFakeBudgetService(1000) },
      ]
    }).compileComponents()

    fixture = TestBed.createComponent(BudgetInput)
    component = fixture.componentInstance
    await fixture.whenStable()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })

  it('should prefill the form with the current budget', () => {
    expect(component.budgetForm.amount().value()).toBe(1000)
  })
})
