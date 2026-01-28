import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StepSkills } from './step-skills';

describe('StepSkills', () => {
  let component: StepSkills;
  let fixture: ComponentFixture<StepSkills>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StepSkills]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StepSkills);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
