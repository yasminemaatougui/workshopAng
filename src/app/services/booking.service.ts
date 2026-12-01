import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private bookings = signal<number[]>([]);

  count = computed(() => this.bookings().length);

  isBooked(id: number): boolean {
    return this.bookings().includes(id);
  }

  book(id: number): void {
    if (!this.isBooked(id)) {
      this.bookings.update(list => [...list, id]);
    }
  }

  cancel(id: number): void {
    this.bookings.update(list => list.filter(b => b !== id));
  }
}
