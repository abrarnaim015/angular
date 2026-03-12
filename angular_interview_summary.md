
# Angular Interview Preparation Summary

_Last generated: 2026-03-12_

---

# 1. Angular Mental Model

Angular adalah **framework frontend untuk membuat Single Page Application (SPA)**.  
Angular menyediakan banyak fitur built‑in seperti:

- Component system
- Dependency Injection
- Router
- HTTP Client
- Reactive system (RxJS & Signals)

Struktur dasar Angular app:

```
Component → Template → UI
Service → Business Logic
Router → Navigation
HTTPClient → API Communication
```

---

# 2. Component

Component adalah **unit utama UI di Angular**.

Setiap component memiliki:

- Class (logic)
- Template (HTML)
- Style (CSS)

Contoh:

```ts
@Component({
  selector: 'app-user',
  template: `<h1>Hello {name}</h1>`
})
export class UserComponent {
  name = "Abrar"
}
```

Selector digunakan sebagai **custom HTML tag**.

```
<app-user></app-user>
```

---

# 3. Data Binding

Data binding adalah cara **komunikasi antara component class dan template**.

### Interpolation
```
{ value }
```

### Property Binding
```
<img [src]="imageUrl">
```

### Event Binding
```
<button (click)="save()">
```

### Two-way Binding
```
<input [(ngModel)]="username">
```

---

# 4. Directives

Directive digunakan untuk **mengubah perilaku HTML**.

Contoh:

### ngIf
```
<div *ngIf="isLoggedIn">
```

### ngFor
```
<li *ngFor="let user of users">
```

---

# 5. Services

Service digunakan untuk:

- Business logic
- API calls
- Shared state

Contoh:

```ts
@Injectable({
  providedIn: 'root'
})
export class UserService {
  getUsers() {
    return this.http.get('/api/users')
  }
}
```

---

# 6. Dependency Injection (DI)

Dependency Injection memungkinkan Angular **menyediakan dependency secara otomatis**.

Contoh:

```
constructor(private userService: UserService)
```

Keuntungan DI:

- Modular code
- Testable
- Reusable

---

# 7. HTTPClient

Angular menyediakan HTTP client built‑in.

Contoh:

```ts
this.http.get('/api/users')
```

HTTPClient mengembalikan:

```
Observable
```

Biasanya dipakai dalam service.

---

# 8. Router

Router digunakan untuk **navigasi antar halaman**.

Contoh:

```ts
const routes = [
  { path: 'users', component: UsersComponent }
]
```

Template:

```
<router-outlet></router-outlet>
```

---

# 9. Lazy Loading

Lazy loading digunakan untuk **memuat module hanya ketika dibutuhkan**.

Contoh:

```ts
{
 path: 'users',
 loadChildren: () =>
   import('./users/users.module').then(m => m.UsersModule)
}
```

Manfaat:

- Mengurangi bundle awal
- Mempercepat loading aplikasi

---

# 10. Route Guards

Route Guard digunakan untuk **mengontrol akses route**.

Contoh:

```ts
canActivate: [AuthGuard]
```

Contoh guard:

```ts
export class AuthGuard implements CanActivate {
 canActivate() {
   return this.authService.isLoggedIn()
 }
}
```

Jenis guard:

- CanActivate
- CanDeactivate
- CanLoad
- Resolve

---

# 11. RxJS

RxJS digunakan untuk **mengelola asynchronous data stream**.

Contoh:

```
Observable
subscribe()
```

Digunakan untuk:

- HTTP request
- WebSocket
- Event streams

---

# 12. Subject vs BehaviorSubject

### Subject
Tidak menyimpan nilai terakhir.

```
subject.next(value)
```

Subscriber baru **tidak mendapatkan data lama**.

### BehaviorSubject

Menyimpan **nilai terakhir**.

```
new BehaviorSubject(initialValue)
```

Subscriber baru langsung mendapatkan value terakhir.

Biasanya digunakan untuk **state management**.

---

# 13. Async Pipe

Async pipe digunakan untuk **subscribe Observable langsung di template**.

Contoh:

```
users$ | async
```

Async pipe otomatis:

- subscribe
- unsubscribe

---

# 14. Signals

Signals adalah **reactive state system di Angular modern**.

Contoh:

```ts
count = signal(0)
```

Update:

```
count.set(1)
```

Signal otomatis memicu update UI.

### Computed

Derived state.

```
computed(() => count() * 2)
```

### Effect

Side effect ketika state berubah.

```
effect(() => console.log(count()))
```

---

# 15. Change Detection

Change Detection adalah mekanisme Angular untuk **memperbarui UI ketika data berubah**.

Default strategy:

Angular memeriksa **seluruh component tree** setiap event.

Trigger:

- click
- http response
- timer
- promise

---

# 16. OnPush Strategy

OnPush membuat Angular **hanya mengecek component ketika diperlukan**.

Trigger:

- Input berubah
- Event terjadi
- Observable emit
- Signal berubah

Contoh:

```ts
changeDetection: ChangeDetectionStrategy.OnPush
```

Manfaat:

- meningkatkan performa aplikasi

---

# 17. Standalone Components

Angular modern memungkinkan component **tanpa NgModule**.

Contoh:

```ts
@Component({
 standalone: true,
 selector: 'app-user',
 template: `Hello`
})
```

Bootstrapping:

```
bootstrapApplication(AppComponent)
```

---

# 18. Smart vs Dumb Components

Pattern arsitektur component.

### Smart Component

Menangani:

- API calls
- state
- business logic

### Dumb Component

Menangani:

- UI rendering
- input/output

Flow:

```
Service → Smart Component → Dumb Component → UI
```

---

# 19. WebSocket

WebSocket adalah **koneksi dua arah real-time antara client dan server**.

Berbeda dengan HTTP request-response.

Contoh penggunaan:

- chat application
- live score
- real-time notification

---

# 20. Angular Architecture Flow

Arsitektur umum Angular app:

```
API
 ↓
Service
 ↓
State (Signal / RxJS)
 ↓
Component
 ↓
Template
 ↓
UI
```

---

# End Notes

Topik yang paling sering muncul di interview Angular:

- Dependency Injection
- RxJS
- Change Detection
- OnPush
- Router & Lazy Loading
- Signals vs RxJS
- Smart vs Dumb Components
