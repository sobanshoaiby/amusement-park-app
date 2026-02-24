import { Injectable, signal, computed } from '@angular/core';

export interface TicketType {
  id: string;
  name: string;
  price: number;
  description: string;
  emoji: string;
}

export interface CartItem {
  ticket: TicketType;
  quantity: number;
  date: string;
}

export const TICKET_TYPES: TicketType[] = [
  { id: 'adult', name: 'Adult', price: 79, description: 'Ages 13+', emoji: '🧑' },
  { id: 'child', name: 'Child', price: 49, description: 'Ages 3–12', emoji: '🧒' },
  { id: 'senior', name: 'Senior', price: 59, description: 'Ages 65+', emoji: '👴' },
  { id: 'vip', name: 'VIP Pass', price: 149, description: 'All-inclusive fast pass', emoji: '⭐' },
];

@Injectable({ providedIn: 'root' })
export class BookingService {
  cartItems = signal<CartItem[]>([]);
  selectedDate = signal<string>('');

  totalItems = computed(() =>
    this.cartItems().reduce((sum, item) => sum + item.quantity, 0)
  );

  totalPrice = computed(() =>
    this.cartItems().reduce((sum, item) => sum + item.ticket.price * item.quantity, 0)
  );

  addToCart(ticket: TicketType, quantity: number, date: string): void {
    if (quantity <= 0) return;
    const existing = this.cartItems().find(i => i.ticket.id === ticket.id && i.date === date);
    if (existing) {
      this.cartItems.update(items =>
        items.map(i => (i.ticket.id === ticket.id && i.date === date)
          ? { ...i, quantity: i.quantity + quantity }
          : i
        )
      );
    } else {
      this.cartItems.update(items => [...items, { ticket, quantity, date }]);
    }
  }

  updateQuantity(ticketId: string, date: string, quantity: number): void {
    if (quantity <= 0) {
      this.removeItem(ticketId, date);
      return;
    }
    this.cartItems.update(items =>
      items.map(i => (i.ticket.id === ticketId && i.date === date) ? { ...i, quantity } : i)
    );
  }

  removeItem(ticketId: string, date: string): void {
    this.cartItems.update(items =>
      items.filter(i => !(i.ticket.id === ticketId && i.date === date))
    );
  }

  clearCart(): void {
    this.cartItems.set([]);
  }
}
