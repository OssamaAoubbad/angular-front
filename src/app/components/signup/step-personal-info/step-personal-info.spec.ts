import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StepPersonalInfo } from './step-personal-info';

describe('StepPersonalInfo', () => {
  let component: StepPersonalInfo;
  let fixture: ComponentFixture<StepPersonalInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StepPersonalInfo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StepPersonalInfo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
