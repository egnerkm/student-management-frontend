import {
  Component,
  computed,
  inject,
  signal,
  TemplateRef,
  viewChild,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { DataTable } from '../../shared/data-table/data-table';
import { Modal } from '../../shared/modal/modal';
import { ActivatedRoute, ParamMap, Router, RouterLink } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ColumnDef, CourseDto, ModalAction } from '../../../models/types';
import { MatDialog } from '@angular/material/dialog';
import { DataService } from '../../../services/data-service';
import { CourseService } from '../../../services/course-service';
import { debounceTime, distinctUntilChanged, Subscription } from 'rxjs';
import { CourseDetails } from '../course-details/course-details';

@Component({
  selector: 'app-course-table',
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
  providers: [CourseService],
  template: `
    <div class="table-actions">
      <mat-form-field style="width: auto">
        <mat-label for="search">Search by course name</mat-label>
        <input matInput id="search" type="text" [formControl]="search" />
      </mat-form-field>
      <button matButton="filled" routerLink="/course-form">
        <mat-icon>add</mat-icon> Add Course
      </button>
    </div>
    <app-data-table
      [columnDefs]="columnDefs"
      [data]="courses()"
      [total]="total()"
      [pageIndex]="page()"
      [pageSize]="pageSize()"
      (viewItem)="openDetails($event)"
      (editItem)="openForm($event)"
      (deleteItem)="deleteRow($event)"
    />
    <ng-template #modal>
      <app-modal title="Delete?" [showActions]="true">
        Do you want to delete {{ courseToDelete()?.courseName }}?
      </app-modal>
    </ng-template>
  `,
  styleUrl: './course-table.scss',
})
export class CourseTable {
  readonly route = inject(ActivatedRoute);
  readonly router = inject(Router);
  readonly dialog = inject(MatDialog);
  readonly modal = viewChild<TemplateRef<Element>>('modal');

  readonly courseService = inject(CourseService);
  readonly courses = this.courseService.data.asReadonly();
  readonly total = this.courseService.total.asReadonly();
  readonly page = computed(
    () => this.courseService.currentQuery()?.page ?? DataService.defaultPage
  );
  readonly pageSize = computed(
    () =>
      this.courseService.currentQuery()?.pageSize ?? DataService.defaultPageSize
  );
  readonly courseToDelete = signal<CourseDto | null>(null);
  readonly search = new FormControl('');

  readonly columnDefs: ColumnDef<CourseDto>[] = [
    { field: 'courseName', displayLabel: 'Course Name' },
    { field: 'departmentName', displayLabel: 'Department Name' },
    { field: 'semester', displayLabel: 'Semester' },
    { field: 'courseYear', displayLabel: 'Course Year' },
    { field: 'credits', displayLabel: 'Credits' },
  ];

  querySubscription: Subscription | null = null;

  ngOnInit() {
    this.querySubscription = this.route.queryParamMap.subscribe(
      (queryParams) => {
        this.getCourses(queryParams);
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
          replaceUrl: true,
        });
      });
  }

  getCourses(queryParams: ParamMap) {
    const query = DataService.createQuery(queryParams);

    this.courseService.getAll(query);
  }

  openDetails(course: CourseDto) {
    this.dialog.open(CourseDetails, {
      data: {
        course,
      },
    });
  }

  openForm(course: CourseDto) {
    this.router.navigateByUrl(`/course-form/${course.id}`);
  }

  deleteRow(course: CourseDto) {
    const modalRef = this.modal();

    if (!modalRef) {
      return;
    }

    this.courseToDelete.set(course);

    this.dialog
      .open(modalRef)
      .afterClosed()
      .subscribe((result: ModalAction) => {
        if (result === 'confirmed') {
          this.courseService.delete(course.id);
        }
      });
  }

  ngOnDestroy() {
    if (this.querySubscription) {
      this.querySubscription.unsubscribe();
    }
  }
}
