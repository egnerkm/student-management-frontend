import { Component, inject } from '@angular/core';
import { ThemeService } from '../../../services/theme-service';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-header',
  imports: [MatButtonToggleModule, MatIconModule, MatMenuModule, RouterLink],
  template: `
    <header>
      <div></div>
      <a class="title" routerLink="/">Student Management</a>
      <button
        matIconButton
        [matMenuTriggerFor]="menu"
        aria-label="Theme Menu"
        class="icon"
      >
        <mat-icon>menu</mat-icon>
      </button>
      <mat-menu #menu="matMenu">
        <button
          mat-menu-item
          (click)="this.themeService.setTheme('light')"
          [disabled]="currentTheme() === 'light'"
        >
          <mat-icon>light_mode</mat-icon>
          <span>Light</span>
        </button>
        <button
          mat-menu-item
          (click)="this.themeService.setTheme('dark')"
          [disabled]="currentTheme() === 'dark'"
        >
          <mat-icon>dark_mode</mat-icon>
          <span>Dark</span>
        </button>
      </mat-menu>
    </header>
  `,
  styleUrl: './header.scss',
})
export class Header {
  readonly themeService = inject(ThemeService);
  readonly currentTheme = this.themeService.currentTheme.asReadonly();
}
