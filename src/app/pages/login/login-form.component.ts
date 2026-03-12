import { ChangeDetectionStrategy, Component, EventEmitter, Output, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

/**
 * Dumb component:
 * - Owns UI (template + form)
 * - Emits events upward
 * - Does NOT call services directly
 */
@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form class="panel" (ngSubmit)="submit()" [formGroup]="form">
      <h2 style="margin: 0 0 8px">Login</h2>
      <p class="muted" style="margin-top: 0">
        Fake login for learning: any non-empty username + password works.
      </p>

      <div class="row" style="align-items: flex-start">
        <div style="flex: 1; min-width: 240px">
          <label class="muted">Username</label>
          <input class="input" formControlName="username" autocomplete="username" />
        </div>

        <div style="flex: 1; min-width: 240px">
          <label class="muted">Password</label>
          <input
            class="input"
            [type]="showPassword() ? 'text' : 'password'"
            formControlName="password"
            autocomplete="current-password"
          />
          <div style="margin-top: 8px">
            <button class="btn" type="button" (click)="togglePassword()">
              {{ showPassword() ? 'Hide' : 'Show' }} password
            </button>
          </div>
        </div>
      </div>

      <div style="margin-top: 12px" class="row">
        <button class="btn primary" type="submit" [disabled]="form.invalid">
          Sign in
        </button>
      </div>
    </form>
  `,
})
export class LoginFormComponent {
  // Signals are great for local UI toggles (no RxJS needed here).
  readonly showPassword = signal(false);

  readonly form = new FormGroup({
    username: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  @Output() readonly login = new EventEmitter<{ username: string; password: string }>();

  togglePassword(): void {
    this.showPassword.update((v) => !v);
  }

  submit(): void {
    if (this.form.invalid) return;
    this.login.emit(this.form.getRawValue());
  }
}

