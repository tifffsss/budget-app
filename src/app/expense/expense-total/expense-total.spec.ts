import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ExpenseTotal } from './expense-total';

describe('ExpenseTotal', () => {
  let component: ExpenseTotal;
  let fixture: ComponentFixture<ExpenseTotal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpenseTotal],
    }).compileComponents();

    fixture = TestBed.createComponent(ExpenseTotal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
