import { Component, inject, signal } from '@angular/core';
import { BookingService, TICKET_TYPES, TicketType } from '../../services/booking';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tickets',
  imports: [RouterLink, FormsModule],
  templateUrl: './tickets.html',
  styleUrl: './tickets.css',
})
export class Tickets {
  booking = inject(BookingService);
  ticketTypes = TICKET_TYPES;
  selectedDate = signal<string>('');
  quantities = signal<Record<string, number>>({ adult: 1, child: 0, senior: 0, vip: 0 });

  get minDate(): string {
    return new Date().toISOString().split('T')[0];
  }

  increment(id: string) {
    this.quantities.update(q => ({ ...q, [id]: (q[id] || 0) + 1 }));
  }

  decrement(id: string) {
    this.quantities.update(q => ({ ...q, [id]: Math.max(0, (q[id] || 0) - 1) }));
  }

  get subtotal(): number {
    return this.ticketTypes.reduce((sum, t) => sum + t.price * (this.quantities()[t.id] || 0), 0);
  }

  get totalTickets(): number {
    return Object.values(this.quantities()).reduce((a, b) => a + b, 0);
  }

  addAllToCart() {
    if (!this.selectedDate()) return;
    this.ticketTypes.forEach(t => {
      const qty = this.quantities()[t.id] || 0;
      if (qty > 0) {
        this.booking.addToCart(t, qty, this.selectedDate());
      }
    });
    this.quantities.set({ adult: 0, child: 0, senior: 0, vip: 0 });
  }
}
