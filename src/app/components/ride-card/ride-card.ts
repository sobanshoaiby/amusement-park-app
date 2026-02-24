import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Ride } from '../../services/ride';

@Component({
  selector: 'app-ride-card',
  imports: [RouterLink],
  templateUrl: './ride-card.html',
  styleUrl: './ride-card.css',
})
export class RideCard {
  @Input() ride!: Ride;

  getThrillColor(): string {
    const map: Record<string, string> = {
      'Mild': '#00D2D3',
      'Moderate': '#FF9F43',
      'Intense': '#FF3366',
      'Extreme': '#6B48FF',
    };
    return map[this.ride.thrillLevel] || '#fff';
  }
}
