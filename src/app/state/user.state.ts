import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable, finalize, map, of, tap } from 'rxjs';

import { User } from '../models/user';
import { UserService } from '../services/user.service';

/**
 * UserState demonstrates a simple shared-state pattern using BehaviorSubject.
 *
 * Why BehaviorSubject?
 * - It holds the "latest value" (snapshot) and emits that value to new subscribers.
 * - Great for small apps where you want a single in-memory source of truth.
 */
@Injectable({ providedIn: 'root' })
export class UserState {
  private readonly api = inject(UserService);

  private readonly usersSubject = new BehaviorSubject<User[]>([]);
  readonly users$ = this.usersSubject.asObservable();

  private readonly isLoadingSubject = new BehaviorSubject<boolean>(false);
  readonly isLoading$ = this.isLoadingSubject.asObservable();

  private readonly favoriteIdsSubject = new BehaviorSubject<ReadonlySet<number>>(new Set());
  readonly favoriteIds$ = this.favoriteIdsSubject.asObservable();

  loadUsers(): Observable<User[]> {
    const alreadyLoaded = this.usersSubject.value.length > 0;
    if (alreadyLoaded) {
      return of(this.usersSubject.value);
    }

    this.isLoadingSubject.next(true);
    return this.api.getUsers().pipe(
      tap((users) => this.usersSubject.next(users)),
      finalize(() => this.isLoadingSubject.next(false)),
    );
  }

  refreshUsers(): Observable<User[]> {
    this.isLoadingSubject.next(true);
    return this.api.getUsers().pipe(
      tap((users) => this.usersSubject.next(users)),
      finalize(() => this.isLoadingSubject.next(false)),
    );
  }

  toggleFavorite(userId: number): void {
    const next = new Set(this.favoriteIdsSubject.value);
    next.has(userId) ? next.delete(userId) : next.add(userId);
    this.favoriteIdsSubject.next(next);
  }

  isFavorite(userId: number): Observable<boolean> {
    return this.favoriteIds$.pipe(map((ids) => ids.has(userId)));
  }

  /** Helper used by User Detail to reuse the cached list when possible. */
  getUserFromCacheOrApi(id: number): Observable<User | undefined> {
    const fromCache = this.usersSubject.value.find((u) => u.id === id);
    if (fromCache) {
      return of(fromCache);
    }
    return this.api.getUserById(id).pipe(
      // jsonplaceholder returns a full User; we still use `undefined` to handle "not found".
      map((user) => user ?? undefined),
    );
  }
}

