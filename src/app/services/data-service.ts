import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SpinnerService } from './spinner-service';
import { ToastService } from './toast-service';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { DataObject, DataQuery, ListWrapper } from '../models/types';
import { TitleCasePipe } from '@angular/common';
/*
  Generic data service that is inherted by the student and course service
  Uses generics and fields to configure for each individual service
*/
@Injectable({
  providedIn: 'root',
})
export class DataService<T extends DataObject, U extends DataObject> {
  static readonly defaultPage = 0;
  static readonly defaultPageSize = 10;

  readonly http = inject(HttpClient);
  readonly spinnerService = inject(SpinnerService);
  readonly toastService = inject(ToastService);
  readonly route = inject(ActivatedRoute);
  readonly router = inject(Router);

  readonly loading = signal(false);
  readonly selectedObject = signal<T | null>(null);
  readonly data = signal<T[]>([]);
  readonly total = signal(0);
  readonly currentQuery = signal<DataQuery | undefined>(undefined);
  // Instantiating for use in a service
  readonly titleCasePipe = new TitleCasePipe();

  // Set in child service class
  baseUrl = '';
  objectType = '';

  constructor() {}

  get(id: number) {
    this.spinnerService.show();
    this.loading.set(true);
    this.http.get<T>(`${this.baseUrl}/${id}`).subscribe({
      next: (res) => {
        this.selectedObject.set(res);
      },
      complete: () => {
        this.spinnerService.hide();
        this.loading.set(false);
      },
    });
  }

  getAll(query?: DataQuery) {
    this.spinnerService.show();
    this.loading.set(true);
    this.currentQuery.set(query);
    const params = new URLSearchParams();

    if (query?.ids) {
      params.set('ids', query.ids.toString());
    }

    if (query?.search) {
      params.set('search', query.search);
    }

    if (query?.sort) {
      params.set('sort', query.sort);
    }

    if (query?.page != null) {
      params.set('page', query.page.toString());
    }

    if (query?.pageSize != null) {
      params.set('pageSize', query.pageSize.toString());
    }

    const paramsValue = `${params.toString()}` ? `?${params.toString()}` : '';

    this.http.get<ListWrapper<T>>(`${this.baseUrl}${paramsValue}`).subscribe({
      next: (res) => {
        this.data.set(res.data);
        this.total.set(res.total);
      },
      complete: () => {
        this.spinnerService.hide();
        this.loading.set(false);
      },
    });
  }

  insert(obj: U, route?: string) {
    // remove any id field before inserting in case of empty string
    obj.id = undefined;

    this.spinnerService.show();
    this.loading.set(true);
    this.http.post<U>(this.baseUrl, obj).subscribe({
      next: () => {
        this.toastService.success(`New ${this.objectType} added successfully.`);

        if (route) {
          this.router.navigateByUrl(route);
        }
      },
      error: (res) => {
        this.toastService.error(`Failed to add new ${this.objectType}.`);
        console.error(res);
      },
      complete: () => {
        this.spinnerService.hide();
        this.loading.set(false);
      },
    });
  }

  update(student: U, route?: string) {
    this.spinnerService.show();
    this.loading.set(true);
    this.http.put<U>(this.baseUrl, student).subscribe({
      next: () => {
        this.toastService.success(
          `${this.titleCasePipe.transform(
            this.objectType
          )} updated successfully.`
        );

        if (route) {
          this.router.navigateByUrl(route);
        }
      },
      error: (res) => {
        this.toastService.error(`Failed to update ${this.objectType}.`);
        console.error(res);
      },
      complete: () => {
        this.spinnerService.hide();
        this.loading.set(false);
      },
    });
  }

  delete(id: number) {
    this.spinnerService.show();
    this.loading.set(true);
    this.http.delete<string>(`${this.baseUrl}/${id}`).subscribe({
      next: () => {
        // If this is the last item on a page past the first, go to the previous page
        // Otherwise, reload the page data
        const page = this.currentQuery()?.page ?? DataService.defaultPage;
        if (this.data().length === 1 && this.data()[0].id === id && page > 0) {
          this.router.navigate([], {
            relativeTo: this.route,
            queryParams: { page: page - 1 },
            queryParamsHandling: 'merge',
            replaceUrl: true,
          });
        } else {
          this.getAll(this.currentQuery());
        }

        this.toastService.success(
          `${this.titleCasePipe.transform(
            this.objectType
          )} removed successfully.`
        );
      },
      error: (res) => {
        this.toastService.error(`Failed to delete ${this.objectType}.`);
        console.error(res);
      },
      complete: () => {
        this.spinnerService.hide();
        this.loading.set(false);
      },
    });
  }

  clearAll() {
    this.selectedObject.set(null);
    this.data.set([]);
    this.total.set(0);
  }

  // shared static function for creating the DataQuery object from query params
  static createQuery(queryParams: ParamMap): DataQuery {
    return {
      search: queryParams.get('search') ?? undefined,
      sort: queryParams.get('sort') ?? undefined,
      page: queryParams.has('page')
        ? Number(queryParams.get('page'))
        : DataService.defaultPage,
      pageSize: queryParams.has('pageSize')
        ? Number(queryParams.get('pageSize'))
        : DataService.defaultPageSize,
    };
  }
}
