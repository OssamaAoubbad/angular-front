import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { StepPersonalInfo } from '../../components/signup/step-personal-info/step-personal-info';
import { StepEducation } from '../../components/signup/step-education/step-education';
import { StepSkills } from '../../components/signup/step-skills/step-skills';
import { StudentProfileService } from '../../services/student-profile';
import { StudentProfile } from '../../models/student-profile.model';

@Component({
  selector: 'app-signup',
  imports: [CommonModule, StepPersonalInfo, StepEducation, StepSkills],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
  currentStep = signal<number>(1);
  
  profile = signal<Partial<StudentProfile>>({});

  constructor(
    private profileService: StudentProfileService,
    private router: Router,
  ) {
    const currentProfile = this.profileService.profile();
    if (currentProfile) {
      this.profile.set(currentProfile);
    }
  }

  onPersonalInfoNext(data: StudentProfile['personal']): void {
    const updatedProfile = { ...this.profile(), personal: data };
    this.profile.set(updatedProfile);
    this.currentStep.set(2);
  }

  onEducationNext(data: StudentProfile['education']): void {
    const updatedProfile = { ...this.profile(), education: data };
    this.profile.set(updatedProfile);
    this.currentStep.set(3);
  }

  onSkillsSubmit(data: StudentProfile['skills']): void {
    const completeProfile: StudentProfile = {
      personal: this.profile().personal!,
      education: this.profile().education,
      skills: data,
    };
    
    this.profileService.saveProfile(completeProfile);
    this.router.navigate(['/agent-choice']);
  }

  goBack(): void {
    if (this.currentStep() > 1) {
      this.currentStep.update(step => step - 1);
    }
  }
}
