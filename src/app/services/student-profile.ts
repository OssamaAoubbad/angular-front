import { Injectable, signal, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { StudentProfile as StudentProfileModel } from '../models/student-profile.model';

@Injectable({
  providedIn: 'root',
})
export class StudentProfileService {
  private readonly STORAGE_KEY = 'student_profile';
  private platformId = inject(PLATFORM_ID);
  private profileSignal = signal<StudentProfileModel | null>(this.loadProfile());

  profile = this.profileSignal.asReadonly();

  constructor() {}

  private loadProfile(): StudentProfileModel | null {
    if (!isPlatformBrowser(this.platformId)) {
      return null;
    }
    const stored = localStorage.getItem(this.STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  }

  saveProfile(profile: StudentProfileModel): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(profile));
    }
    this.profileSignal.set(profile);
  }

  updatePersonalInfo(personal: StudentProfileModel['personal']): void {
    const current = this.profileSignal() || {};
    const updated: StudentProfileModel = { ...current as any, personal };
    this.saveProfile(updated);
  }

  updateEducation(education: StudentProfileModel['education']): void {
    const current = this.profileSignal() || {};
    const updated: StudentProfileModel = { ...current as any, education };
    this.saveProfile(updated);
  }

  updateSkills(skills: StudentProfileModel['skills']): void {
    const current = this.profileSignal() || {};
    const updated: StudentProfileModel = { ...current as any, skills };
    this.saveProfile(updated);
  }

  clearProfile(): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem(this.STORAGE_KEY);
    }
    this.profileSignal.set(null);
  }
}
