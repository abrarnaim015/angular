import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

import { User } from '../../models/user';
import { UserState } from '../../state/user.state';
import { UserListComponent } from './user-list/user-list.component';

/**
 * UsersPageComponent is a SMART component:
 * - triggers data loading
 * - coordinates shared state + UI state
 *
 * It demonstrates Signals for local UI state (search + toggles),
 * while UserState uses BehaviorSubject for shared state.
 */
@Component({
  selector: 'app-users-page',
  standalone: true,
  imports: [AsyncPipe, UserListComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="panel">
      <div class="row">
        <div>
          <h2 style="margin: 0 0 6px">Users</h2>
          <p class="muted" style="margin: 0">
            Data from <code>jsonplaceholder.typicode.com</code> via HttpClient.
          </p>
        </div>
        <div class="spacer"></div>

        <button class="btn" type="button" (click)="refresh()">Refresh</button>
      </div>

      <div class="row" style="margin-top: 12px">
        <input
          class="input"
          placeholder="Search by name or email..."
          [value]="searchTerm()"
          (input)="onSearch(($any($event.target)).value)"
        />
        <label class="muted">
          <input type="checkbox" [checked]="favoritesOnly()" (change)="toggleFavoritesOnly()" />
          Favorites only
        </label>
        <div class="spacer"></div>

        <!-- AsyncPipe demonstrates observable rendering; state is still BehaviorSubject-based. -->
        <span class="muted">
          Total: <strong>{{ usersCount$ | async }}</strong>
        </span>
      </div>
    </div>

    <div style="margin-top: 16px">
      @if (isLoading$ | async) {
        <div class="panel">Loading users...</div>
      } @else {
        <app-user-list
          [users]="filteredUsers()"
          [favoriteIds]="favoriteIds()"
          (toggleFavorite)="toggleFavorite($event)"
        />
      }
    </div>

    <div class="panel" style="margin-top: 16px">
      <p class="muted" style="margin: 0">
        Tip: click a user to open the detail route.
      </p>
    </div>
  `,
})
export class UsersPageComponent {
  private readonly userState = inject(UserState);

  readonly isLoading$ = this.userState.isLoading$;
  readonly usersCount$ = this.userState.users$.pipe(map((users) => users.length));

  // UI state (Signals): fast, local, synchronous.
  readonly searchTerm = signal('');
  readonly favoritesOnly = signal(false);

  // Bridge shared Observables -> Signals for ergonomic UI derivations.
  private readonly users = toSignal(this.userState.users$, { initialValue: [] as User[] });
  readonly favoriteIds = toSignal(this.userState.favoriteIds$, { initialValue: new Set<number>() });

  readonly filteredUsers = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    const onlyFavorites = this.favoritesOnly();
    const favoriteIds = this.favoriteIds();

    return this.users().filter((u) => {
      const matchesTerm =
        term.length === 0 ||
        u.name.toLowerCase().includes(term) ||
        u.email.toLowerCase().includes(term);
      const matchesFavorites = !onlyFavorites || favoriteIds.has(u.id);
      return matchesTerm && matchesFavorites;
    });
  });

  constructor() {
    // Trigger initial load. This subscription completes after the HTTP request.
    this.userState.loadUsers().pipe(takeUntilDestroyed()).subscribe();
  }

  onSearch(next: string): void {
    this.searchTerm.set(next);
  }

  toggleFavoritesOnly(): void {
    this.favoritesOnly.update((v) => !v);
  }

  toggleFavorite(userId: number): void {
    this.userState.toggleFavorite(userId);
  }

  refresh(): void {
    this.userState.refreshUsers().pipe(takeUntilDestroyed()).subscribe();
  }
}
