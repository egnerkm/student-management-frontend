import { Component, inject } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { SpinnerService } from '../../../services/spinner-service';

@Component({
  selector: 'app-spinner',
  imports: [MatProgressSpinnerModule],
  template: `
    <div class="spinner-container">
      @if (spinnerService.isVisible()) {
      <mat-spinner></mat-spinner>
      }
    </div>
  `,
  styleUrl: './spinner.scss',
})
export class Spinner {
  readonly spinnerService = inject(SpinnerService);
}
