import { ComponentFixture, TestBed } from '@angular/core/testing'
import { BudgetInput } from './budget-input'

describe('BudgetInput', () => {
  let component: BudgetInput
  let fixture: ComponentFixture<BudgetInput>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BudgetInput],
    }).compileComponents()

    fixture = TestBed.createComponent(BudgetInput)
    component = fixture.componentInstance
    await fixture.whenStable()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
