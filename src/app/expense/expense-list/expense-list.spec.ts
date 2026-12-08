import { ComponentFixture, TestBed } from '@angular/core/testing'
import { ExpenseList } from './expense-list'
import { testProviders } from '../../../testing/test-providers'
import { HttpTestingController } from '@angular/common/http/testing'
import { BudgetService } from '../../budget/budget-service'
import { createFakeBudgetService } from '../../../testing/fake-budget-service'

describe('ExpenseList', () => {
  let component: ExpenseList
  let fixture: ComponentFixture<ExpenseList>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseList],
      providers: [
        ...testProviders,
        { provide: BudgetService, useValue: createFakeBudgetService() },
      ]
    }).compileComponents()

    fixture = TestBed.createComponent(ExpenseList)
    component = fixture.componentInstance

    TestBed.tick() // lance les effets, donc la requête de httpResource
    const httpTesting = TestBed.inject(HttpTestingController)
    httpTesting.match(() => true).forEach((request) => request.flush([]))

    await fixture.whenStable()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })

  it('should display the page title', () => {
    fixture.detectChanges()
    const title = (fixture.nativeElement as HTMLElement).querySelector('h1')
    expect(title?.textContent).toContain('Dépenses')
  })
})
