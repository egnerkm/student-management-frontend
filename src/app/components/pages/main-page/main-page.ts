import { Component, inject, signal } from '@angular/core';
import { StudentTable } from '../../students/student-table/student-table';
import { MatTabsModule } from '@angular/material/tabs';
import { CourseTable } from '../../courses/course-table/course-table';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-main-page',
  imports: [StudentTable, CourseTable, MatTabsModule],
  template: `
    <mat-tab-group
      animationDuration="0ms"
      [selectedIndex]="activeTabIndex()"
      preserveContent
    >
      <mat-tab label="Students" id="student">
        <!-- lazy load content -->
        <ng-template matTabContent>
          <app-student-table />
        </ng-template>
      </mat-tab>
      <mat-tab label="Courses" id="course">
        <ng-template matTabContent>
          <app-course-table />
        </ng-template>
      </mat-tab>
    </mat-tab-group>
  `,
  styleUrl: './main-page.scss',
})
export class MainPage {
  readonly router = inject(Router);
  readonly route = inject(ActivatedRoute);
  readonly activeTabIndex = signal(0);

  // using a name-based mapping to avoid depending on the order
  readonly tabMapping = new Map<string, number>([
    ['student', 0],
    ['course', 1],
  ]);

  querySubscription: Subscription | null = null;

  ngOnInit() {
    this.querySubscription = this.route.queryParamMap.subscribe(
      (queryParams) => {
        this.activeTabIndex.set(
          this.tabMapping.get(queryParams.get('tab') ?? 'student') ?? 0
        );
      }
    );
  }

  ngOnDestroy() {
    if (this.querySubscription) {
      this.querySubscription.unsubscribe();
    }
  }
}
