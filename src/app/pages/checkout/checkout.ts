import { Component, inject, signal } from '@angular/core';
import { BookingService } from '../../services/booking';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-checkout',
  imports: [FormsModule, RouterLink],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout {
  booking = inject(BookingService);
  orderPlaced = signal(false);
  bookingRef = Math.floor(Math.random() * 90000 + 10000).toString();

  form = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  };

  placeOrder() {
    if (!this.form.email || !this.form.cardNumber) return;
    this.orderPlaced.set(true);
    this.booking.clearCart();
  }
}
