import { Component, computed, effect, inject, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { StudentService } from '../../../services/student-service';
import { StudentSaveDto } from '../../../models/types';
import { MatSelectModule } from '@angular/material/select';
import { CourseService } from '../../../services/course-service';

@Component({
  selector: 'app-student-form',
  imports: [
    RouterLink,
    ReactiveFormsModule,
    MatInputModule,
    MatDatepickerModule,
    MatButtonModule,
    MatSelectModule,
  ],
  providers: [StudentService, CourseService],
  template: `
    @if (dataLoaded()) {
    <form [formGroup]="studentForm" (ngSubmit)="onSubmit()">
      <div class="form-container">
        <div class="form-item">
          <mat-form-field>
            <mat-label for="firstName">First Name</mat-label>
            <input
              required
              matInput
              id="firstName"
              type="text"
              formControlName="firstName"
            />
          </mat-form-field>
        </div>
        <div class="form-item">
          <mat-form-field>
            <mat-label for="lastName">Last Name</mat-label>
            <input
              required
              matInput
              id="lastName"
              type="text"
              formControlName="lastName"
            />
          </mat-form-field>
        </div>
        <div class="form-item">
          <mat-form-field>
            <mat-label for="email">Email</mat-label>
            <input
              required
              matInput
              id="email"
              type="email"
              formControlName="email"
            />
            <mat-hint>person&#64;example.com</mat-hint>
          </mat-form-field>
        </div>
        <div class="form-item">
          <mat-form-field>
            <mat-label for="phoneNumber">Phone Number</mat-label>
            <input
              required
              matInput
              id="phoneNumber"
              type="tel"
              formControlName="phoneNumber"
            />
            <mat-hint>10-digit (with or without dashes)</mat-hint>
          </mat-form-field>
        </div>
        <div class="form-item">
          <mat-form-field>
            <mat-label>Date of Birth</mat-label>
            <input
              required
              matInput
              id="dateOfBirth"
              [matDatepicker]="dateOfBirth"
              formControlName="dateOfBirth"
            />
            <mat-hint>MM/DD/YYYY</mat-hint>
            <mat-datepicker-toggle
              matIconSuffix
              [for]="dateOfBirth"
            ></mat-datepicker-toggle>
            <mat-datepicker #dateOfBirth></mat-datepicker>
          </mat-form-field>
        </div>
        <div class="form-item">
          <mat-form-field>
            <mat-label for="gpa">GPA</mat-label>
            <input matInput id="gpa" type="number" formControlName="gpa" />
          </mat-form-field>
        </div>
        <div class="form-item">
          <mat-form-field>
            <mat-label for="major">Major</mat-label>
            <input matInput id="major" type="text" formControlName="major" />
          </mat-form-field>
        </div>
        <div class="form-item">
          <mat-form-field>
            <mat-label>Courses</mat-label>
            <mat-select formControlName="courseIds" [value]="[]" multiple>
              @for(course of courses(); track course.id) {
              <mat-option [value]="course.id">{{
                course.courseName
              }}</mat-option>
              }
            </mat-select>
          </mat-form-field>
        </div>
        <div class="form-item">
          <div class="form-action-container">
            <button matButton="tonal" type="button" routerLink="/">
              Cancel
            </button>
            <button
              matButton="filled"
              type="submit"
              [disabled]="!studentForm.valid"
            >
              Submit
            </button>
          </div>
        </div>
      </div>
      <input type="hidden" formControlName="id" />
    </form>
    }
  `,
  styleUrl: './student-form.scss',
})
export class StudentForm {
  readonly route = inject(ActivatedRoute);
  readonly studentService = inject(StudentService);
  readonly courseService = inject(CourseService);
  readonly courses = this.courseService.data.asReadonly();

  readonly student = computed<StudentSaveDto>(() => {
    const selectedObject = this.studentService.selectedObject();
    return this.id() === selectedObject?.id ? selectedObject : {};
  });
  readonly dataLoaded = signal(false);
  readonly id = signal<number | null>(null);

  // these defaults are overriden by the effect when loading an existing record
  readonly studentForm = new FormGroup({
    id: new FormControl<number | null>(null),
    firstName: new FormControl('', [Validators.required]),
    lastName: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    phoneNumber: new FormControl('', [
      Validators.required,
      Validators.pattern(/^\d{3}-?\d{3}-?\d{4}$/),
    ]),
    dateOfBirth: new FormControl<Date | null>(new Date(), [
      Validators.required,
    ]),
    gpa: new FormControl(0, [Validators.min(0), Validators.max(4)]),
    major: new FormControl(''),
    courseIds: new FormControl<number[]>([]),
  });

  constructor() {
    effect(() => {
      // Only need to run this when editing an existing student
      if (!this.student().id) {
        return;
      }

      const dateOfBirth = this.student().dateOfBirth;

      this.studentForm.patchValue(
        {
          ...this.student(),
          dateOfBirth: dateOfBirth
            ? new Date(dateOfBirth + 'T00:00:00')
            : new Date(),
        },
        { emitEvent: false }
      );

      this.dataLoaded.set(true);
    });

    effect(() => {
      if (this.courses().length === 0) {
        this.studentForm.controls.courseIds.disable();
      } else {
        this.studentForm.controls.courseIds.enable();
      }
    });
  }

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const paramId = params.get('id');

      if (paramId) {
        this.id.set(Number(paramId));
      }

      // load record, otherwise this is creating a new one
      const id = this.id();
      if (id) {
        this.studentService.get(id);
      } else {
        this.dataLoaded.set(true);
      }
    });

    // Quick solution for time constraints. Better solution would be something like an autocomplete field
    // that searches by course name.
    this.courseService.getAll();
  }

  onSubmit() {
    // update if there is an exisitng id, otherwise insert
    if (this.student().id) {
      this.studentService.update(this.studentForm.value, '/');
    } else {
      this.studentService.insert(this.studentForm.value, '/');
    }
  }
}
