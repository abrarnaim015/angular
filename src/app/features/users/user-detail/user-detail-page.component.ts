import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { combineLatest, map, switchMap } from 'rxjs';

import { UserState } from '../../../state/user.state';
import { UserDetailComponent } from './user-detail.component';

/**
 * Smart component:
 * - Reads route params
 * - Coordinates state + API
 * - Passes data down to a dumb UI component
 */
@Component({
  selector: 'app-user-detail-page',
  standalone: true,
  imports: [AsyncPipe, RouterLink, UserDetailComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="row" style="margin-bottom: 12px">
      <a class="btn" routerLink="/users">← Back</a>
    </div>

    @if (vm$ | async; as vm) {
      @if (vm.user) {
        <app-user-detail
          [user]="vm.user"
          [isFavorite]="vm.isFavorite"
          (toggleFavorite)="toggleFavorite($event)"
        />
      } @else {
        <div class="panel">User not found.</div>
      }
    } @else {
      <div class="panel">Loading...</div>
    }
  `,
})
export class UserDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly userState = inject(UserState);

  readonly vm$ = this.route.paramMap.pipe(
    map((params) => Number(params.get('id'))),
    switchMap((id) =>
      combineLatest([
        this.userState.getUserFromCacheOrApi(id),
        this.userState.favoriteIds$.pipe(map((ids) => ids.has(id))),
      ]).pipe(map(([user, isFavorite]) => ({ user, isFavorite }))),
    ),
  );

  toggleFavorite(userId: number): void {
    this.userState.toggleFavorite(userId);
  }
}

