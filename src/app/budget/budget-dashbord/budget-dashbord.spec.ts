import { ComponentFixture, TestBed } from '@angular/core/testing'
import { BudgetDashbord } from './budget-dashbord'
import { testProviders } from '../../../testing/test-providers'

describe('BudgetDashbord', () => {
  let component: BudgetDashbord
  let fixture: ComponentFixture<BudgetDashbord>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BudgetDashbord],
      providers: testProviders,
    }).compileComponents()

    fixture = TestBed.createComponent(BudgetDashbord)
    component = fixture.componentInstance
    // await fixture.whenStable()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
