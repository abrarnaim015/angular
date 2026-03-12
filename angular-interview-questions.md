# 1. Apa itu Angular?

Angular adalah **framework frontend berbasis TypeScript** yang digunakan untuk membangun **Single Page Application (SPA)**.

Angular menyediakan banyak fitur built-in seperti:

- Routing
- Dependency Injection
- HTTP Client
- Reactive programming dengan RxJS
- Component-based architecture

---

# 2. Apa itu Component di Angular?

Component adalah **unit utama UI di Angular**.

Component terdiri dari:

- Class (logic)
- Template (HTML)
- Style (CSS)

Contoh:

```ts
@Component({
  selector: "app-user",
  template: `<h1>Hello {{ name }}</h1>`,
})
export class UserComponent {
  name = "Abrar";
}
```

---

# 3. Apa itu Data Binding?

Data binding adalah cara **menghubungkan data antara component dan template**.

Jenis data binding:

| Type             | Contoh               |
| ---------------- | -------------------- |
| Interpolation    | `{{value}}`          |
| Property Binding | `[src]="imageUrl"`   |
| Event Binding    | `(click)="save()"`   |
| Two-way Binding  | `[(ngModel)]="name"` |

---

# 4. Apa itu Directive?

Directive digunakan untuk **mengubah perilaku atau struktur DOM**.

Contoh directive:

- `*ngIf`
- `*ngFor`
- `*ngSwitch`

Directive yang menggunakan `*` disebut **Structural Directive**.

---

# 5. Apa itu Service di Angular?

Service digunakan untuk menangani:

- Business logic
- API calls
- Shared state

Service biasanya digunakan bersama **Dependency Injection**.

---

# 6. Apa itu Dependency Injection?

Dependency Injection adalah mekanisme Angular untuk **menyediakan dependency secara otomatis**.

Contoh:

```ts
constructor(private userService: UserService) {}
```

Keuntungan:

- Code lebih modular
- Mudah di-test
- Reusable

---

# 7. Apa itu RxJS di Angular?

RxJS adalah library untuk **reactive programming menggunakan Observables**.

Digunakan untuk:

- HTTP request
- Event streams
- WebSocket
- Async data flow

---

# 8. Apa itu Observable?

Observable adalah **stream data yang dapat menghasilkan banyak value seiring waktu**.

Untuk menerima data:

```ts
observable.subscribe();
```

---

# 9. Perbedaan Observable dan Promise

| Observable      | Promise           |
| --------------- | ----------------- |
| Multiple values | Single value      |
| Lazy execution  | Eager execution   |
| Cancelable      | Tidak bisa cancel |
| Banyak operator | Lebih sederhana   |

---

# 10. Apa itu Subject?

Subject adalah Observable yang juga bisa **emit data secara manual**.

Contoh:

```ts
subject.next(value);
```

Biasanya digunakan untuk **event stream**.

---

# 11. Apa itu BehaviorSubject?

BehaviorSubject adalah Subject yang **menyimpan nilai terakhir**.

Subscriber baru akan langsung menerima **nilai terakhir tersebut**.

Biasanya digunakan untuk **state management**.

---

# 12. Apa itu Async Pipe?

Async pipe digunakan untuk **subscribe Observable langsung di template**.

Contoh:

```html
users$ | async
```

Async pipe otomatis:

- subscribe
- unsubscribe

---

# 13. Apa itu Change Detection?

Change Detection adalah mekanisme Angular untuk **memeriksa perubahan data dan memperbarui UI**.

Angular menjalankan change detection saat:

- Event terjadi
- HTTP response
- Promise resolve
- Timer

---

# 14. Apa itu OnPush Change Detection?

OnPush adalah strategi change detection yang membuat Angular hanya memeriksa component ketika:

- Input berubah
- Event terjadi
- Observable emit
- Signal berubah

Ini membantu meningkatkan **performa aplikasi**.

---

# 15. Apa itu Angular Signals?

Signals adalah sistem reactivity baru di Angular untuk **mengelola state tanpa RxJS**.

Contoh:

```ts
count = signal(0);
```

Update state:

```ts
count.set(1);
```

UI akan otomatis update.

---

# 16. Apa itu Computed Signal?

Computed digunakan untuk membuat **derived state dari signal lain**.

Contoh:

```ts
doubleCount = computed(() => count() * 2);
```

Jika `count` berubah, `doubleCount` juga akan update.

---

# 17. Apa itu Effect dalam Signals?

Effect menjalankan kode ketika **signal dependency berubah**.

Contoh:

```ts
effect(() => {
  console.log(count());
});
```

---

# 18. Apa itu Angular Router?

Angular Router digunakan untuk **navigasi antar halaman dalam SPA**.

Konsep penting:

- Routes configuration
- `router-outlet`
- `routerLink`

---

# 19. Apa itu Lazy Loading?

Lazy Loading adalah teknik untuk **memuat module hanya ketika diperlukan**.

Tujuannya:

- Mengurangi bundle awal
- Mempercepat loading aplikasi

---

# 20. Apa itu Route Guard?

Route Guard digunakan untuk **mengontrol akses ke suatu route**.

Contoh:

- Halaman dashboard hanya bisa diakses user login.

Guard akan menentukan apakah user boleh mengakses route tersebut.

---

# 21. Apa itu Smart dan Dumb Component?

Smart Component:

- Fetch data
- Mengelola state
- Business logic

Dumb Component:

- Menampilkan UI
- Menerima input
- Emit event

Tujuannya adalah memisahkan **logic dan UI**.

---

# 22. Apa itu Standalone Component?

Standalone component adalah component yang **tidak memerlukan NgModule**.

Contoh:

```ts
@Component({
  standalone: true
})
```

Dependency langsung dideklarasikan di component.

---

# 23. Apa itu WebSocket?

WebSocket adalah protokol komunikasi **real-time dua arah antara client dan server**.

Digunakan untuk:

- Chat application
- Live notifications
- Real-time data

---

# 24. Bagaimana Angular mengelola state?

State bisa dikelola menggunakan:

- BehaviorSubject
- Signals
- NgRx
- Services

Untuk aplikasi kecil biasanya cukup menggunakan **Service + BehaviorSubject**.

---

# 25. Kenapa Angular menggunakan Dependency Injection?

Dependency Injection membantu:

- Mengurangi coupling
- Memudahkan testing
- Membuat code lebih modular
- Mempermudah maintainability

---

# Tips Menjawab Interview Angular

Saat menjawab pertanyaan Angular, gunakan kata-kata seperti:

- Architecture
- Performance
- Maintainability
- Scalability

Ini membuat jawaban terlihat **lebih senior dan profesional**.
