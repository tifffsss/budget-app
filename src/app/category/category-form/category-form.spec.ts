import { ComponentFixture, TestBed } from '@angular/core/testing'
import { CategoryForm } from './category-form'
import { testProviders } from '../../../testing/test-providers'

describe('CategoryForm', () => {
  let component: CategoryForm
  let fixture: ComponentFixture<CategoryForm>

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoryForm],
      providers: testProviders,
    }).compileComponents()

    fixture = TestBed.createComponent(CategoryForm)
    component = fixture.componentInstance
    // await fixture.whenStable()
  })

  it('should create', () => {
    expect(component).toBeTruthy()
  })
})
