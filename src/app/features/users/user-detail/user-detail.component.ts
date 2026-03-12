import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

import { User } from '../../../models/user';

/**
 * Dumb component for the User Detail UI.
 */
@Component({
  selector: 'app-user-detail',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="panel">
      <h2 style="margin: 0 0 6px">{{ user.name }}</h2>
      <p class="muted" style="margin: 0 0 12px">{{ user.email }}</p>

      <button class="btn" type="button" (click)="toggleFavorite.emit(user.id)">
        {{ isFavorite ? 'Unfavorite' : 'Favorite' }}
      </button>
    </div>
  `,
})
export class UserDetailComponent {
  @Input({ required: true }) user!: User;
  @Input({ required: true }) isFavorite = false;
  @Output() readonly toggleFavorite = new EventEmitter<number>();
}

