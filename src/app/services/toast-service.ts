import { inject, Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

// Simple service for showing a success or error toast message
@Injectable({
  providedIn: 'root',
})
export class ToastService {
  readonly snackBar = inject(MatSnackBar);
  readonly duration = 5000;

  constructor() {}

  success(message: string) {
    this.snackBar.open(message, undefined, {
      duration: this.duration,
      horizontalPosition: 'left',
      verticalPosition: 'bottom',
      panelClass: 'success-snackbar',
    });
  }

  error(message: string) {
    this.snackBar.open(message, undefined, {
      duration: this.duration,
      horizontalPosition: 'left',
      verticalPosition: 'bottom',
      panelClass: 'error-snackbar',
    });
  }
}
