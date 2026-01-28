import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface Agent {
  id: string;
  name: string;
  icon: string;
  path: string;
}

interface MenuItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  type: 'agent' | 'action';
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <!-- Desktop Sidebar -->
    <aside class="sidebar-desktop">
      <!-- Logo / Platform Name -->
      <div class="sidebar-header">
        <div class="sidebar-logo">
          <span class="logo-icon">🎓</span>
          <span class="logo-text">EduAI</span>
        </div>
      </div>

      <!-- Agents Section -->
      <div class="sidebar-section">
        <h3 class="sidebar-section-title">Agents IA</h3>
        <nav class="sidebar-nav">
          <a
            *ngFor="let agent of agents"
            [routerLink]="[agent.path]"
            routerLinkActive="active"
            class="sidebar-nav-item sidebar-nav-agent"
          >
            <span class="nav-icon">{{ agent.icon }}</span>
            <span class="nav-label">{{ agent.name }}</span>
          </a>
        </nav>
      </div>

      <!-- Divider -->
      <div class="sidebar-divider"></div>

      <!-- Actions Section -->
      <div class="sidebar-section">
        <nav class="sidebar-nav">
          <a
            routerLink="/profile"
            routerLinkActive="active"
            class="sidebar-nav-item"
          >
            <span class="nav-icon">👤</span>
            <span class="nav-label">Profil</span>
          </a>
          <a href="#" class="sidebar-nav-item">
            <span class="nav-icon">📚</span>
            <span class="nav-label">Historique</span>
          </a>
          <a href="#" class="sidebar-nav-item">
            <span class="nav-icon">🚪</span>
            <span class="nav-label">Déconnexion</span>
          </a>
        </nav>
      </div>
    </aside>

    <!-- Mobile Menu Trigger Button -->
    <button
      class="mobile-menu-trigger"
      (click)="toggleMobileMenu()"
      aria-label="Menu"
    >
      <span class="hamburger-icon">
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
      </span>
    </button>

    <!-- Mobile Drawer Overlay -->
    <div
      *ngIf="mobileMenuOpen()"
      class="sidebar-overlay"
      (click)="closeMobileMenu()"
    ></div>

    <!-- Mobile Drawer -->
    <aside *ngIf="mobileMenuOpen()" class="sidebar-mobile">
      <!-- Logo / Platform Name -->
      <div class="sidebar-header">
        <div class="sidebar-logo">
          <span class="logo-icon">🎓</span>
          <span class="logo-text">EduAI</span>
        </div>
        <button class="close-button" (click)="closeMobileMenu()">✕</button>
      </div>

      <!-- Agents Section -->
      <div class="sidebar-section">
        <h3 class="sidebar-section-title">Agents IA</h3>
        <nav class="sidebar-nav">
          <a
            *ngFor="let agent of agents"
            [routerLink]="[agent.path]"
            routerLinkActive="active"
            class="sidebar-nav-item sidebar-nav-agent"
            (click)="closeMobileMenu()"
          >
            <span class="nav-icon">{{ agent.icon }}</span>
            <span class="nav-label">{{ agent.name }}</span>
          </a>
        </nav>
      </div>

      <!-- Divider -->
      <div class="sidebar-divider"></div>

      <!-- Actions Section -->
      <div class="sidebar-section">
        <nav class="sidebar-nav">
          <a
            routerLink="/profile"
            routerLinkActive="active"
            class="sidebar-nav-item"
            (click)="closeMobileMenu()"
          >
            <span class="nav-icon">👤</span>
            <span class="nav-label">Profil</span>
          </a>
          <a href="#" class="sidebar-nav-item" (click)="closeMobileMenu()">
            <span class="nav-icon">📚</span>
            <span class="nav-label">Historique</span>
          </a>
          <a href="#" class="sidebar-nav-item" (click)="closeMobileMenu()">
            <span class="nav-icon">🚪</span>
            <span class="nav-label">Déconnexion</span>
          </a>
        </nav>
      </div>
    </aside>
  `,
  styles: `
    /* Desktop Sidebar */
    .sidebar-desktop {
      display: none;
    }

    @media (min-width: 768px) {
      .sidebar-desktop {
        display: flex;
        flex-direction: column;
        width: 260px;
        height: 100vh;
        background-color: var(--color-bg-main);
        border-right: 1px solid var(--color-border);
        padding: var(--spacing-lg) var(--spacing-md);
        overflow-y: auto;
        position: fixed;
        left: 0;
        top: 0;
      }
    }

    /* Mobile Menu Trigger */
    .mobile-menu-trigger {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      background: none;
      border: none;
      cursor: pointer;
      padding: 0;
      position: fixed;
      top: 12px;
      left: 12px;
      z-index: 999;
    }

    @media (min-width: 768px) {
      .mobile-menu-trigger {
        display: none;
      }
    }

    .hamburger-icon {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .hamburger-line {
      display: block;
      width: 24px;
      height: 2px;
      background-color: var(--color-text-primary);
      border-radius: 1px;
      transition: all 0.3s ease;
    }

    /* Mobile Drawer */
    .sidebar-mobile {
      display: flex;
      flex-direction: column;
      position: fixed;
      left: 0;
      top: 0;
      width: 260px;
      height: 100vh;
      background-color: var(--color-bg-main);
      border-right: 1px solid var(--color-border);
      padding: var(--spacing-lg) var(--spacing-md);
      overflow-y: auto;
      z-index: 1000;
      animation: slideIn 0.3s ease;
    }

    @media (min-width: 768px) {
      .sidebar-mobile {
        display: none;
      }
    }

    .sidebar-overlay {
      display: block;
      position: fixed;
      inset: 0;
      background-color: rgba(0, 0, 0, 0.5);
      z-index: 999;
      animation: fadeIn 0.3s ease;
    }

    @media (min-width: 768px) {
      .sidebar-overlay {
        display: none;
      }
    }

    /* Sidebar Header (Logo) */
    .sidebar-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: var(--spacing-2xl);
      padding-bottom: var(--spacing-lg);
      border-bottom: 1px solid var(--color-border);
    }

    .sidebar-logo {
      display: flex;
      align-items: center;
      gap: var(--spacing-sm);
      text-decoration: none;
      color: var(--color-text-primary);
    }

    .logo-icon {
      font-size: 24px;
    }

    .logo-text {
      font-size: 20px;
      font-weight: 700;
      color: var(--color-primary);
    }

    .close-button {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      background: none;
      border: none;
      cursor: pointer;
      font-size: 20px;
      color: var(--color-text-secondary);
      transition: color 0.2s ease;
    }

    .close-button:hover {
      color: var(--color-text-primary);
    }

    /* Sidebar Sections */
    .sidebar-section {
      margin-bottom: var(--spacing-2xl);
    }

    .sidebar-section-title {
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      color: var(--color-text-secondary);
      margin-bottom: var(--spacing-md);
      letter-spacing: 0.5px;
    }

    /* Sidebar Navigation */
    .sidebar-nav {
      display: flex;
      flex-direction: column;
      gap: var(--spacing-sm);
    }

    .sidebar-nav-item {
      display: flex;
      align-items: center;
      gap: var(--spacing-md);
      padding: var(--spacing-md) var(--spacing-lg);
      color: var(--color-text-secondary);
      text-decoration: none;
      border-radius: var(--radius-md);
      transition: all 0.2s ease;
      cursor: pointer;
      border: 2px solid transparent;
    }

    .sidebar-nav-item:hover {
      background-color: rgba(79, 70, 229, 0.05);
      color: var(--color-text-primary);
    }

    .sidebar-nav-item.active {
      background-color: var(--color-accent-pastel);
      color: var(--color-primary);
      border-color: var(--color-primary);
      font-weight: 600;
    }

    .sidebar-nav-agent {
      border: 2px solid transparent;
    }

    .sidebar-nav-agent:hover {
      background-color: rgba(79, 70, 229, 0.08);
    }

    .nav-icon {
      font-size: 20px;
      min-width: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .nav-label {
      font-size: 14px;
      font-weight: 500;
    }

    /* Sidebar Divider */
    .sidebar-divider {
      height: 1px;
      background-color: var(--color-border);
      margin: var(--spacing-lg) 0;
    }

    /* Animations */
    @keyframes slideIn {
      from {
        transform: translateX(-100%);
      }
      to {
        transform: translateX(0);
      }
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }
  `,
})
export class SidebarComponent {
  mobileMenuOpen = signal(false);

  agents: Agent[] = [
    {
      id: 'education',
      name: 'Éducation',
      icon: '🎓',
      path: '/chat/education',
    },
    {
      id: 'orientation',
      name: 'Orientation',
      icon: '🧭',
      path: '/chat/orientation',
    },
    {
      id: 'insertion-pro',
      name: 'Insertion Pro',
      icon: '💼',
      path: '/chat/insertion-pro',
    },
  ];

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((value) => !value);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
