import { Component, inject } from '@angular/core';
import { RideService } from '../../services/ride';
import { Hero } from '../../components/hero/hero';
import { RideCard } from '../../components/ride-card/ride-card';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [Hero, RideCard, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private rideService = inject(RideService);
  featuredRides = this.rideService.getRides().slice(0, 3);

  stats = [
    { value: '50+', label: 'Thrilling Rides', emoji: '🎢' },
    { value: '2M+', label: 'Happy Visitors', emoji: '😄' },
    { value: '365', label: 'Days Open', emoji: '📅' },
    { value: '25yr', label: 'Of Experience', emoji: '🏆' },
  ];
}
