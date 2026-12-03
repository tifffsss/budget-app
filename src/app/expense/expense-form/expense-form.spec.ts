import { ComponentFixture, TestBed } from '@angular/core/testing'
import { ExpenseForm } from './expense-form'
import { testProviders } from '../../../testing/test-providers'

describe('ExpenseForm', () => {
  let component: ExpenseForm
  let fixture: ComponentFixture<ExpenseForm>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseForm],
      providers: testProviders,
    }).compileComponents()

    fixture = TestBed.createComponent(ExpenseForm)
    component = fixture.componentInstance
    // await fixture.whenStable()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })

  it('should display the page title', () => {
    fixture.detectChanges()
    const title = (fixture.nativeElement as HTMLElement).querySelector('h1')
    expect(title?.textContent).toContain('Dépense')
  })
})
