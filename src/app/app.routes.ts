import { Routes } from '@angular/router';
import { MainPage } from './components/pages/main-page/main-page';
import { StudentForm } from './components/students/student-form/student-form';
import { CourseForm } from './components/courses/course-form/course-form';

export const routes: Routes = [
  {
    path: '',
    component: MainPage,
    title: 'Main Page',
  },
  {
    path: 'student-form',
    component: StudentForm,
    title: 'Student Form',
  },
  {
    path: 'student-form/:id',
    component: StudentForm,
    title: 'Student Form',
  },
  {
    path: 'course-form',
    component: CourseForm,
    title: 'Course Form',
  },
  {
    path: 'course-form/:id',
    component: CourseForm,
    title: 'Course Form',
  },
];
