import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { Observable } from "rxjs";

import { APP_CONFIG } from "../core/config/app.config";
import { User } from "../models/user";

/**
 * UserService is responsible for API communication (Single Responsibility).
 * It demonstrates HttpClient + DI.
 */
@Injectable({ providedIn: "root" })
export class UserService {
  private readonly http = inject(HttpClient);

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${APP_CONFIG.apiBaseUrl}/users`);
  }

  getUserById(id: number): Observable<User> {
    return this.http.get<User>(`${APP_CONFIG.apiBaseUrl}/users/${id}`);
  }
}
