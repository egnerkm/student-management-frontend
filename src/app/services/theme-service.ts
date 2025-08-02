import { DOCUMENT, inject, Injectable, signal } from '@angular/core';
import { Theme } from '../models/types';

// Theme service for controlling the light and dark theme preferences in localStorage
@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  readonly document = inject(DOCUMENT);
  readonly currentTheme = signal<Theme>(
    (localStorage.getItem('studentManagementTheme') as Theme) ?? 'light'
  );

  constructor() {
    if (this.currentTheme() === 'dark') {
      this.document.documentElement.classList.add('dark-mode');
    } else {
      this.document.documentElement.classList.remove('dark-mode');
    }
  }

  setTheme(theme: Theme) {
    this.currentTheme.set(theme);
    localStorage.setItem('studentManagementTheme', theme);

    if (theme === 'dark') {
      this.document.documentElement.classList.add('dark-mode');
    } else {
      this.document.documentElement.classList.remove('dark-mode');
    }
  }

  toggleTheme() {
    if (this.currentTheme() === 'light') {
      this.setTheme('dark');
    } else {
      this.setTheme('light');
    }
  }
}
