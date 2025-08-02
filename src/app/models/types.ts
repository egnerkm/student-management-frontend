export type Theme = 'light' | 'dark';

export type DataQuery = {
  ids?: number[] | null;
  search?: string | null;
  sort?: string | null;
  page?: number | null;
  pageSize?: number | null;
};

// type for GET requests
export type StudentDto = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: Date;
  gpa?: number | null;
  major?: string | null;
  courseIds?: number[] | null;
  fullName: string;
  createdDate?: Date | null;
  modifiedDate?: Date | null;
};

// type for POST, PUT, DELETE
export type StudentSaveDto = {
  id?: number | null;
  firstName?: string | null;
  lastName?: string | null;
  email?: string | null;
  phoneNumber?: string | null;
  dateOfBirth?: Date | null;
  gpa?: number | null;
  major?: string | null;
  courseIds?: number[] | null;
};

// type for GET requests
export type CourseDto = {
  id: number;
  courseName: string;
  departmentName: string;
  semester: string;
  courseYear: number;
  credits: number;
  professorName: string;
  studentIds?: number[] | null;
  createdDate?: Date | null;
  modifiedDate?: Date | null;
};

// type for POST, PUT, DELETE
export type CourseSaveDto = {
  id?: number | null;
  courseName?: string | null;
  departmentName?: string | null;
  semester?: string | null;
  courseYear?: number | null;
  credits?: number | null;
  professorName?: string | null;
};

export type ListWrapper<T> = {
  data: T[];
  count: number;
  total: number;
};

export type DataObject = {
  id?: number | null;
};

export type ColumnDef<T extends DataObject> = {
  field: keyof T;
  displayLabel: string;
  render?: (object: T) => string;
};

export type ModalAction = 'confirmed' | 'cancelled';
