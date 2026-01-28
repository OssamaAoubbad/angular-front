import { Component, output, input } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { StudentProfile } from '../../../models/student-profile.model';

@Component({
  selector: 'app-step-education',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './step-education.html',
  styleUrl: './step-education.css',
})
export class StepEducation {
  private fb = new FormBuilder();
  
  initialData = input<StudentProfile['education'] | undefined>();
  next = output<StudentProfile['education']>();
  
  form: FormGroup;

  constructor() {
    this.form = this.fb.group({
      level: [''],
      field: [''],
      school: [''],
      diplomas: [''],
      strongSubjects: [''],
    });

    if (this.initialData()) {
      this.form.patchValue(this.initialData()!);
    }
  }

  onSubmit(): void {
    this.next.emit(this.form.value);
  }
}
