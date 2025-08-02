import { Component, computed, inject } from '@angular/core';
import { CourseDto } from '../../../models/types';
import { Modal } from '../../shared/modal/modal';
import { DetailsField } from '../../shared/details-field/details-field';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { StudentService } from '../../../services/student-service';

type CourseDialogData = {
  course: CourseDto;
};

@Component({
  selector: 'app-course-details',
  imports: [Modal, DetailsField],
  providers: [StudentService],
  template: `
    <app-modal title="Course Details">
      <div class="details-container">
        <app-details-field label="Course Name" class="details-item">
          {{ course.courseName }}
        </app-details-field>
        <app-details-field label="Department Name" class="details-item">
          {{ course.departmentName }}
        </app-details-field>
        <app-details-field label="Semester" class="details-item">
          {{ course.semester }}
        </app-details-field>
        <app-details-field label="Course Year" class="details-item">
          {{ course.courseYear }}
        </app-details-field>
        <app-details-field label="Credits" class="details-item">
          {{ course.credits }}
        </app-details-field>
        <app-details-field label="Professor Name" class="details-item">
          {{ course.professorName }}
        </app-details-field>
      </div>
      @if (students().length) {
      <div style="margin-top: 32px;">
        <h2>Students</h2>
        <ul>
          @for (student of students(); track student.id) {
          <li>
            {{ student.displayName }}
          </li>
          }
        </ul>
      </div>
      }
    </app-modal>
  `,
  styleUrl: './course-details.scss',
})
export class CourseDetails {
  readonly data = inject<CourseDialogData>(MAT_DIALOG_DATA);
  readonly course = this.data.course;

  readonly studentService = inject(StudentService);
  readonly students = computed(() =>
    this.studentService
      .data()
      .map((data) => ({ id: data.id, displayName: data.fullName }))
  );

  ngOnInit() {
    if (this.course.studentIds?.length) {
      this.studentService.getAll({ ids: this.course.studentIds });
    } else {
      this.studentService.clearAll();
    }
  }
}
