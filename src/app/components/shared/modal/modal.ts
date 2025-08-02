import { Component, inject, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import {
  MatDialogActions,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { ModalAction } from '../../../models/types';

/*
  Generic modal component that accepts a title and can bind actions to two buttons
  Content is inserted with ng-content
*/
@Component({
  selector: 'app-modal',
  imports: [MatButtonModule, MatIconModule, MatDialogModule, MatDialogActions],
  template: `
    <div class="modal-container">
      <div mat-dialog-title class="modal-header">
        @if (title()) {
        <div class="modal-title">{{ title() }}</div>
        }
        <button
          matMiniFab="filled"
          aria-label="Close"
          mat-dialog-close
          style="margin-left: auto"
        >
          <mat-icon>close</mat-icon>
        </button>
      </div>
      <mat-dialog-content>
        <ng-content></ng-content>
      </mat-dialog-content>
      @if (showActions()) {
      <mat-dialog-actions>
        <button matButton="filled" (click)="handleCancel()">
          {{ cancelActionLabel() }}
        </button>
        <button matButton="filled" (click)="handleConfirm()">
          {{ confirmActionLabel() }}
        </button>
      </mat-dialog-actions>
      }
    </div>
  `,
  styleUrl: './modal.scss',
})
export class Modal {
  readonly title = input('');
  readonly showActions = input(false);
  readonly confirmActionLabel = input('Confirm');
  readonly cancelActionLabel = input('Cancel');
  readonly dialogRef: MatDialogRef<Modal, ModalAction> = inject(
    MatDialogRef<Modal, ModalAction>
  );

  handleConfirm() {
    this.dialogRef.close('confirmed');
  }

  handleCancel() {
    this.dialogRef.close('cancelled');
  }
}
