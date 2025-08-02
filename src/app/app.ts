import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/layout/header/header';
import { Spinner } from './components/layout/spinner/spinner';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Spinner],
  template: `
    <main>
      <app-header></app-header>
      <div class="container">
        <router-outlet />
      </div>
      <app-spinner></app-spinner>
    </main>
  `,
  styleUrl: './app.scss',
})
export class App {
  protected title = 'student-management';
}
