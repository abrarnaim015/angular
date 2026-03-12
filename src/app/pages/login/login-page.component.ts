import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { AuthService } from '../../core/auth.service';
import { LoginFormComponent } from './login-form.component';

/**
 * Smart component:
 * - Coordinates routing and services
 * - Owns business logic (login flow)
 */
@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [LoginFormComponent, AsyncPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="panel">
      <p class="muted" style="margin: 0">
        Auth state (from BehaviorSubject):
        <strong>{{ (isLoggedIn$ | async) ? 'Logged in' : 'Logged out' }}</strong>
      </p>
    </div>

    <div style="margin-top: 16px">
      <app-login-form (login)="onLogin($event)"></app-login-form>
    </div>

    @if (errorMessage()) {
      <p style="color: var(--danger); margin-top: 12px">{{ errorMessage() }}</p>
    }
  `,
})
export class LoginPageComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly isLoggedIn$ = this.auth.isLoggedIn$;
  readonly errorMessage = signal<string | null>(null);

  onLogin(payload: { username: string; password: string }): void {
    this.errorMessage.set(null);
    this.auth.login(payload.username, payload.password).subscribe((ok) => {
      if (!ok) {
        this.errorMessage.set('Please enter a username and password.');
        return;
      }

      const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/dashboard';
      void this.router.navigateByUrl(returnUrl);
    });
  }
}

