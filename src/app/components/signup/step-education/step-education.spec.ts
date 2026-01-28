import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StepEducation } from './step-education';

describe('StepEducation', () => {
  let component: StepEducation;
  let fixture: ComponentFixture<StepEducation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StepEducation]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StepEducation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
