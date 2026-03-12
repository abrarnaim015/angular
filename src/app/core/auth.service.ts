import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';

/**
 * AuthService demonstrates:
 * - Dependency Injection (`inject(AuthService)` / constructor injection)
 * - Shared state via BehaviorSubject (global auth state)
 *
 * This is a fake login (educational). Any non-empty username/password logs you in.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly storageKey = 'ald_demo_isLoggedIn';

  private readonly isLoggedInSubject = new BehaviorSubject<boolean>(
    localStorage.getItem(this.storageKey) === 'true',
  );

  /** Observable auth state. Components should prefer `AsyncPipe` over manual subscribe. */
  readonly isLoggedIn$ = this.isLoggedInSubject.asObservable();

  get isLoggedInSnapshot(): boolean {
    return this.isLoggedInSubject.value;
  }

  login(username: string, password: string): Observable<boolean> {
    const ok = username.trim().length > 0 && password.trim().length > 0;
    if (ok) {
      this.isLoggedInSubject.next(true);
      localStorage.setItem(this.storageKey, 'true');
    }
    return of(ok);
  }

  logout(): void {
    this.isLoggedInSubject.next(false);
    localStorage.removeItem(this.storageKey);
  }
}

