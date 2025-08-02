import {
  Component,
  computed,
  effect,
  inject,
  input,
  output,
} from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { ColumnDef, DataObject } from '../../../models/types';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSortModule, Sort } from '@angular/material/sort';
import { ActivatedRoute, Router } from '@angular/router';

/*
  Generic data table component that accepts column definitions and a list of objects
  to display in the table
  Also manages paginated events and updates URL params
*/
@Component({
  selector: 'app-data-table',
  imports: [
    MatTableModule,
    MatIconModule,
    MatButtonModule,
    MatPaginatorModule,
    MatSortModule,
  ],
  template: `
    <table
      mat-table
      matSort
      [dataSource]="dataSource"
      (matSortChange)="onSortChange($event)"
    >
      @for (column of columnDefs(); track column.field) {
      <ng-container [matColumnDef]="column.field.toString()">
        <th mat-sort-header mat-header-cell *matHeaderCellDef>
          {{ column.displayLabel }}
        </th>
        <td mat-cell *matCellDef="let obj">
          {{ column.render ? column.render(obj) : obj[column.field] }}
        </td>
      </ng-container>
      }
      <ng-container matColumnDef="actions">
        <th mat-header-cell *matHeaderCellDef>Actions</th>
        <td mat-cell *matCellDef="let obj">
          <div class="action-container">
            <button
              matMiniFab="filled"
              aria-label="View"
              (click)="viewItem.emit(obj)"
            >
              <mat-icon>visibility</mat-icon>
            </button>
            <button
              matMiniFab="filled"
              aria-label="Edit"
              (click)="editItem.emit(obj)"
            >
              <mat-icon>edit</mat-icon>
            </button>
            <button
              matMiniFab="filled"
              aria-label="Delete"
              (click)="deleteItem.emit(obj)"
            >
              <mat-icon>delete</mat-icon>
            </button>
          </div>
        </td>
      </ng-container>
      <tr mat-header-row *matHeaderRowDef="displayedColumns()"></tr>
      <tr mat-row *matRowDef="let row; columns: displayedColumns()"></tr>
      <tr *matNoDataRow style="height: 52px;">
        <td
          [attr.colspan]="displayedColumns().length"
          style="text-align: center;"
        >
          No Data
        </td>
      </tr>
    </table>
    <mat-paginator
      [length]="total()"
      [pageIndex]="pageIndex()"
      [pageSize]="pageSize()"
      [pageSizeOptions]="[10, 25, 50, 100]"
      (page)="onPageChange($event)"
      aria-label="Select page"
    >
    </mat-paginator>
  `,
  styleUrl: './data-table.scss',
})
export class DataTable<T extends DataObject> {
  readonly router = inject(Router);
  readonly route = inject(ActivatedRoute);

  readonly columnDefs = input.required<ColumnDef<T>[]>();
  readonly data = input.required<T[]>();
  readonly total = input.required<number>();
  readonly pageIndex = input.required<number>();
  readonly pageSize = input.required<number>();

  readonly viewItem = output<T>();
  readonly editItem = output<T>();
  readonly deleteItem = output<T>();

  readonly displayedColumns = computed(() => [
    ...this.columnDefs().map((columnDef) => columnDef.field),
    'actions',
  ]);

  readonly dataSource = new MatTableDataSource<T>([]);

  constructor() {
    // Update the data source whenever the object list changes
    effect(() => {
      this.dataSource.data = this.data();
    });
  }

  onPageChange(pageEvent: PageEvent) {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: pageEvent.pageIndex, pageSize: pageEvent.pageSize },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  onSortChange(sortState: Sort) {
    const sort = sortState.direction
      ? `${sortState.active}:${sortState.direction}`
      : null;

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { sort },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }
}
