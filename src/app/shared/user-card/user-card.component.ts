import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

import { User } from '../../models/user';

/**
 * Dumb presentational component (reusable card).
 * Inputs drive rendering; Output emits user intent.
 */
@Component({
  selector: 'app-user-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="panel" style="display: flex; align-items: center; gap: 12px">
      <div style="flex: 1">
        <div style="font-weight: 650">{{ user.name }}</div>
        <div class="muted">{{ user.email }}</div>
      </div>

      <button
        class="btn"
        type="button"
        (click)="onToggleFavorite($event)"
        [class.primary]="isFavorite"
        title="Toggle favorite"
      >
        {{ isFavorite ? '★' : '☆' }}
      </button>
    </div>
  `,
})
export class UserCardComponent {
  @Input({ required: true }) user!: User;
  @Input({ required: true }) isFavorite = false;
  @Output() readonly toggleFavorite = new EventEmitter<void>();

  onToggleFavorite(event: MouseEvent): void {
    // Prevent the card's routerLink wrapper from navigating when toggling favorite.
    event.preventDefault();
    event.stopPropagation();
    this.toggleFavorite.emit();
  }
}

