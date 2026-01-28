import { Component, output, input } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { StudentProfile } from '../../../models/student-profile.model';

@Component({
  selector: 'app-step-skills',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './step-skills.html',
  styleUrl: './step-skills.css',
})
export class StepSkills {
  private fb = new FormBuilder();
  
  initialData = input<StudentProfile['skills'] | undefined>();
  next = output<StudentProfile['skills']>();
  
  form: FormGroup;

  constructor() {
    this.form = this.fb.group({
      technical: [''],
      languages: [''],
      softSkills: [''],
      tools: [''],
    });

    if (this.initialData()) {
      this.form.patchValue(this.initialData()!);
    }
  }

  onSubmit(): void {
    this.next.emit(this.form.value);
  }
}
