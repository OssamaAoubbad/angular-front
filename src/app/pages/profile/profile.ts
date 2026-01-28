import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { StudentProfileService } from '../../services/student-profile';

@Component({
  selector: 'app-profile',
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile {
  profile = computed(() => this.profileService.profile());

  constructor(
    private profileService: StudentProfileService,
    private router: Router,
  ) {}

  goBack(): void {
    this.router.navigate(['/agent-choice']);
  }

  editProfile(): void {
    this.router.navigate(['/signup']);
  }

  logout(): void {
    this.profileService.clearProfile();
    this.router.navigate(['/signup']);
  }
}
