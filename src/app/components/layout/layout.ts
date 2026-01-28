import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [SidebarComponent, RouterOutlet],
  template: `
    <div class="app-container">
      <app-sidebar></app-sidebar>
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: `
    .app-container {
      display: flex;
      min-height: 100vh;
      background-color: var(--color-bg-main);
    }

    @media (max-width: 767px) {
      .app-container {
        flex-direction: column;
        padding-top: 52px;
      }
    }

    .main-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow-y: auto;
      padding: 0;
    }

    @media (min-width: 768px) {
      .main-content {
        margin-left: 260px;
      }
    }
  `,
})
export class LayoutComponent {}
