import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { map } from 'rxjs';

import { UserState } from '../../state/user.state';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [RouterLink, AsyncPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="panel">
      <h2 style="margin: 0 0 6px">Dashboard</h2>
      <p class="muted" style="margin: 0">
        This page is protected by a Route Guard.
      </p>
      <div style="margin-top: 12px" class="row">
        <a class="btn primary" routerLink="/users">Go to Users</a>
      </div>
    </div>

    <div class="panel" style="margin-top: 16px">
      <h3 style="margin: 0 0 8px">State preview</h3>
      <p class="muted" style="margin: 0">
        Users loaded in memory:
        <strong>{{ (usersCount$ | async) ?? 0 }}</strong>
      </p>
    </div>
  `,
})
export class DashboardPageComponent {
  private readonly userState = inject(UserState);

  // Observable + AsyncPipe: no manual subscriptions needed.
  readonly usersCount$ = this.userState.users$.pipe(map((users) => users.length));
}
