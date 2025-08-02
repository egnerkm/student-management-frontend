import { Component, computed, inject } from '@angular/core';
import { StudentDto } from '../../../models/types';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { DatePipe, DecimalPipe } from '@angular/common';
import { Modal } from '../../shared/modal/modal';
import { DetailsField } from '../../shared/details-field/details-field';
import { CourseService } from '../../../services/course-service';

type StudentDialogData = {
  student: StudentDto;
};

@Component({
  selector: 'app-student-details',
  imports: [DatePipe, DecimalPipe, Modal, DetailsField],
  providers: [CourseService],
  template: `
    <app-modal title="Student Details">
      <div class="details-container">
        <app-details-field label="Last Name" class="details-item">
          {{ student.lastName }}
        </app-details-field>
        <app-details-field label="First Name" class="details-item">
          {{ student.firstName }}
        </app-details-field>
        <app-details-field label="Email" class="details-item">
          {{ student.email }}
        </app-details-field>
        <app-details-field label="Phone Number" class="details-item">
          {{ student.phoneNumber }}
        </app-details-field>
        <app-details-field label="Date of Birth" class="details-item">
          {{ student.dateOfBirth | date }}
        </app-details-field>
        <app-details-field label="GPA" class="details-item">
          {{ student.gpa | number : '1.2-2' }}
        </app-details-field>
        <app-details-field label="Major" class="details-item">
          {{ student.major }}
        </app-details-field>
      </div>
      @if (courses().length) {
      <div style="margin-top: 32px;">
        <h2>Courses</h2>
        <ul>
          @for (course of courses(); track course.id) {
          <li>
            {{ course.displayName }}
          </li>
          }
        </ul>
      </div>
      }
    </app-modal>
  `,
  styleUrl: './student-details.scss',
})
export class StudentDetails {
  readonly data = inject<StudentDialogData>(MAT_DIALOG_DATA);
  readonly student = this.data.student;
  readonly courseService = inject(CourseService);
  readonly courses = computed(() =>
    this.courseService
      .data()
      .map((data) => ({ id: data.id, displayName: data.courseName }))
  );

  ngOnInit() {
    if (this.student.courseIds?.length) {
      this.courseService.getAll({ ids: this.student.courseIds });
    } else {
      this.courseService.clearAll();
    }
  }
}
