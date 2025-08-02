import { Component, input } from '@angular/core';

// Shared component for the details fields
@Component({
  selector: 'app-details-field',
  imports: [],
  template: `
    @if (label()) {
    <strong class="details-label">{{ label() }}</strong>
    }
    <div><ng-content></ng-content></div>
  `,
  styleUrl: './details-field.scss',
})
export class DetailsField {
  readonly label = input('');
}
