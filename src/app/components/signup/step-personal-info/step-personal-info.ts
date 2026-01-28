import { Component, output, input } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { StudentProfile } from '../../../models/student-profile.model';

@Component({
  selector: 'app-step-personal-info',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './step-personal-info.html',
  styleUrl: './step-personal-info.css',
})
export class StepPersonalInfo {
  private fb = new FormBuilder();
  
  initialData = input<StudentProfile['personal'] | undefined>();
  next = output<StudentProfile['personal']>();
  
  form: FormGroup;

  constructor() {
    this.form = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      country: ['', Validators.required],
      city: ['', Validators.required],
    });

    if (this.initialData()) {
      this.form.patchValue(this.initialData()!);
    }
  }

  onSubmit(): void {
    if (this.form.valid) {
      this.next.emit(this.form.value);
    }
  }
}
