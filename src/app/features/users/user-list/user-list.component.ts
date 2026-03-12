import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';

import { User } from '../../../models/user';
import { UserCardComponent } from '../../../shared/user-card/user-card.component';

/**
 * Dumb component:
 * - Receives data via @Input
 * - Emits events via @Output
 * - Pure UI rendering (OnPush-friendly)
 */
@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [RouterLink, UserCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (users.length === 0) {
      <div class="panel">No users to show.</div>
    } @else {
      <div style="display: grid; gap: 12px">
        @for (u of users; track u.id) {
          <a [routerLink]="['/users', u.id]" style="text-decoration: none">
            <app-user-card
              [user]="u"
              [isFavorite]="favoriteIds.has(u.id)"
              (toggleFavorite)="toggleFavorite.emit(u.id)"
            />
          </a>
        }
      </div>
    }
  `,
})
export class UserListComponent {
  @Input({ required: true }) users: readonly User[] = [];
  @Input({ required: true }) favoriteIds: ReadonlySet<number> = new Set<number>();

  @Output() readonly toggleFavorite = new EventEmitter<number>();
}

