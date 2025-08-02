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
import { CourseService } from '../../../services/course-service';
import { CourseSaveDto } from '../../../models/types';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-course-form',
  imports: [
    RouterLink,
    ReactiveFormsModule,
    MatInputModule,
    MatDatepickerModule,
    MatButtonModule,
    MatSelectModule,
  ],
  providers: [CourseService],
  template: `
    @if (dataLoaded()) {
    <form [formGroup]="courseForm" (ngSubmit)="onSubmit()">
      <div class="form-container">
        <div class="form-item">
          <mat-form-field>
            <mat-label for="courseName">Course Name</mat-label>
            <input
              required
              matInput
              id="courseName"
              type="text"
              formControlName="courseName"
            />
          </mat-form-field>
        </div>
        <div class="form-item">
          <mat-form-field>
            <mat-label for="departmentName">Department Name</mat-label>
            <input
              required
              matInput
              id="departmentName"
              type="text"
              formControlName="departmentName"
            />
          </mat-form-field>
        </div>
        <div class="form-item">
          <mat-form-field>
            <mat-label>Semester</mat-label>
            <mat-select formControlName="semester" [value]="">
              <mat-option value="Fall">Fall</mat-option>
              <mat-option value="Spring">Spring</mat-option>
              <mat-option value="Summer">Summer</mat-option>
              <mat-option value="Winter">Winter</mat-option>
            </mat-select>
          </mat-form-field>
        </div>
        <div class="form-item">
          <mat-form-field>
            <mat-label for="courseYear">Course Year</mat-label>
            <input
              required
              matInput
              id="courseYear"
              type="number"
              formControlName="courseYear"
            />
          </mat-form-field>
        </div>
        <div class="form-item">
          <mat-form-field>
            <mat-label for="credits">Credits</mat-label>
            <input
              required
              matInput
              id="credits"
              type="number"
              formControlName="credits"
            />
            <mat-hint>Whole numbers</mat-hint>
          </mat-form-field>
        </div>
        <div class="form-item">
          <mat-form-field>
            <mat-label for="professorName">Professor Name</mat-label>
            <input
              matInput
              id="professorName"
              type="text"
              formControlName="professorName"
            />
          </mat-form-field>
        </div>
        <div class="form-item">
          <div class="form-action-container">
            <button
              matButton="tonal"
              type="button"
              routerLink="/"
              [queryParams]="{ tab: 'course' }"
            >
              Cancel
            </button>
            <button
              matButton="filled"
              type="submit"
              [disabled]="!courseForm.valid"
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
  styleUrl: './course-form.scss',
})
export class CourseForm {
  readonly route = inject(ActivatedRoute);
  readonly courseService = inject(CourseService);
  readonly course = computed<CourseSaveDto>(() => {
    const selectedObject = this.courseService.selectedObject();
    return this.id() === selectedObject?.id ? selectedObject : {};
  });
  readonly dataLoaded = signal(false);
  readonly id = signal<number | null>(null);

  // these defaults are overriden by the effect when loading an existing record
  readonly courseForm = new FormGroup({
    id: new FormControl<number | null>(null),
    courseName: new FormControl('', [Validators.required]),
    departmentName: new FormControl('', [Validators.required]),
    semester: new FormControl('', [Validators.required]),
    courseYear: new FormControl(0, [Validators.required]),
    credits: new FormControl(0, [
      Validators.required,
      Validators.pattern(/^\d+$/),
    ]),
    professorName: new FormControl('', [Validators.required]),
  });

  constructor() {
    effect(() => {
      // Only need to run this when editing an existing course
      if (!this.course().id) {
        return;
      }

      this.courseForm.patchValue(this.course(), { emitEvent: false });
      this.dataLoaded.set(true);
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
        this.courseService.get(id);
      } else {
        this.dataLoaded.set(true);
      }
    });
  }

  onSubmit() {
    // update if there is an exisitng id, otherwise insert
    if (this.course().id) {
      this.courseService.update(this.courseForm.value, '/?tab=course');
    } else {
      this.courseService.insert(this.courseForm.value, '/?tab=course');
    }
  }
}
