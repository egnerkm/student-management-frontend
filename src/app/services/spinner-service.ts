import { Injectable, signal } from '@angular/core';

// Simple spinner service for showing a spinner while loading data
@Injectable({
  providedIn: 'root',
})
export class SpinnerService {
  readonly isVisible = signal(false);

  constructor() {}

  show() {
    this.toggle(true);
  }

  hide() {
    this.toggle(false);
  }

  toggle(visible: boolean) {
    this.isVisible.set(visible);
  }
}
