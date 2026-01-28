import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgentChoice } from './agent-choice';

describe('AgentChoice', () => {
  let component: AgentChoice;
  let fixture: ComponentFixture<AgentChoice>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgentChoice]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgentChoice);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
