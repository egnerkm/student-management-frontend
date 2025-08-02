import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { StudentDto, StudentSaveDto } from '../models/types';
import { DataService } from './data-service';

@Injectable({
  providedIn: 'root',
})
export class StudentService extends DataService<StudentDto, StudentSaveDto> {
  constructor() {
    super();
    this.baseUrl = `${environment.apiUrl}/students`;
    this.objectType = 'student';
  }
}
