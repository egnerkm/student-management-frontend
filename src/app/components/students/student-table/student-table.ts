import {
  Component,
  computed,
  inject,
  signal,
  TemplateRef,
  viewChild,
} from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { ActivatedRoute, ParamMap, Router, RouterLink } from '@angular/router';
import { StudentService } from '../../../services/student-service';
import { DataTable } from '../../shared/data-table/data-table';
import { ColumnDef, ModalAction, StudentDto } from '../../../models/types';
import { MatDialog } from '@angular/material/dialog';
import { StudentDetails } from '../student-details/student-details';
import { Modal } from '../../shared/modal/modal';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { DataService } from '../../../services/data-service';
import { MatInputModule } from '@angular/material/input';
import { debounceTime, distinctUntilChanged, Subscription } from 'rxjs';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-table',
  imports: [
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    DataTable,
    Modal,
    RouterLink,
    MatInputModule,
    ReactiveFormsModule,
  ],
  providers: [StudentService],
  template: `
    <div class="table-actions">
      <mat-form-field style="width: auto">
        <mat-label for="search">Search by first/last name</mat-label>
        <input matInput id="search" type="text" [formControl]="search" />
      </mat-form-field>
      <button matButton="filled" routerLink="/student-form">
        <mat-icon>add</mat-icon> Add Student
      </button>
    </div>
    <app-data-table
      [columnDefs]="columnDefs"
      [data]="students()"
      [total]="total()"
      [pageIndex]="page()"
      [pageSize]="pageSize()"
      (viewItem)="openDetails($event)"
      (editItem)="openForm($event)"
      (deleteItem)="deleteRow($event)"
    />
    <ng-template #modal>
      <app-modal title="Delete?" [showActions]="true">
        Do you want to delete {{ studentToDelete()?.fullName }}?
      </app-modal>
    </ng-template>
  `,
  styleUrl: './student-table.scss',
})
export class StudentTable {
  readonly route = inject(ActivatedRoute);
  readonly router = inject(Router);
  readonly dialog = inject(MatDialog);
  readonly modal = viewChild<TemplateRef<Element>>('modal');

  readonly studentService = inject(StudentService);
  readonly students = this.studentService.data.asReadonly();
  readonly total = this.studentService.total.asReadonly();
  readonly page = computed(
    () => this.studentService.currentQuery()?.page ?? DataService.defaultPage
  );
  readonly pageSize = computed(
    () =>
      this.studentService.currentQuery()?.pageSize ??
      DataService.defaultPageSize
  );
  readonly studentToDelete = signal<StudentDto | null>(null);
  readonly search = new FormControl('');

  readonly columnDefs: ColumnDef<StudentDto>[] = [
    { field: 'firstName', displayLabel: 'First Name' },
    { field: 'lastName', displayLabel: 'Last Name' },
    { field: 'email', displayLabel: 'Email' },
    { field: 'phoneNumber', displayLabel: 'Phone Number' },
    {
      field: 'major',
      displayLabel: 'Major',
      render: (student) => student.major || 'Undecided',
    },
  ];

  querySubscription: Subscription | null = null;

  ngOnInit() {
    this.querySubscription = this.route.queryParamMap.subscribe(
      (queryParams) => {
        this.getStudents(queryParams);
      }
    );

    this.search.valueChanges
      .pipe(debounceTime(300), distinctUntilChanged())
      .subscribe((results) => {
        const searchParam = results || null;
        this.router.navigate([], {
          relativeTo: this.route,
          queryParams: { search: searchParam, page: 0 },
          queryParamsHandling: 'merge',
        });
      });
  }

  getStudents(queryParams: ParamMap) {
    const query = DataService.createQuery(queryParams);

    this.studentService.getAll(query);
  }

  openDetails(student: StudentDto) {
    this.dialog.open(StudentDetails, {
      data: {
        student,
      },
    });
  }

  openForm(student: StudentDto) {
    this.router.navigateByUrl(`/student-form/${student.id}`);
  }

  deleteRow(student: StudentDto) {
    const modalRef = this.modal();

    if (!modalRef) {
      return;
    }

    this.studentToDelete.set(student);

    this.dialog
      .open(modalRef)
      .afterClosed()
      .subscribe((result: ModalAction) => {
        if (result === 'confirmed') {
          this.studentService.delete(student.id);
        }
      });
  }

  ngOnDestroy() {
    if (this.querySubscription) {
      this.querySubscription.unsubscribe();
    }
  }
}
