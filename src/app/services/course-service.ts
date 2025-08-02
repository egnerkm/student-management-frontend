import { Injectable } from '@angular/core';
import { DataService } from './data-service';
import { CourseDto, CourseSaveDto } from '../models/types';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CourseService extends DataService<CourseDto, CourseSaveDto> {
  constructor() {
    super();
    this.baseUrl = `${environment.apiUrl}/courses`;
    this.objectType = 'course';
  }
}
