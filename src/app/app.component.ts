import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

import { AuthService } from './core/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, AsyncPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container">
      <header class="panel">
        <div class="row">
          <a routerLink="/" class="muted" style="text-decoration: none">
            <strong>Angular Learning Dashboard</strong>
          </a>
          <div class="spacer"></div>

          <!-- AsyncPipe demonstrates subscription management in templates. -->
          @if (isLoggedIn$ | async) {
            <a class="btn" routerLink="/dashboard">Dashboard</a>
            <a class="btn" routerLink="/users">Users</a>
            <button class="btn danger" type="button" (click)="logout()">Logout</button>
          } @else {
            <a class="btn primary" routerLink="/login">Login</a>
          }
        </div>
      </header>

      <main style="margin-top: 16px">
        <router-outlet />
      </main>
    </div>
  `,
})
export class AppComponent {
  private readonly auth = inject(AuthService);

  readonly isLoggedIn$ = this.auth.isLoggedIn$;

  logout(): void {
    this.auth.logout();
  }
}

