import { Component, inject, signal } from '@angular/core';
import { RideService, Ride } from '../../services/ride';
import { RideCard } from '../../components/ride-card/ride-card';

@Component({
  selector: 'app-rides',
  imports: [RideCard],
  templateUrl: './rides.html',
  styleUrl: './rides.css',
})
export class Rides {
  private rideService = inject(RideService);
  allRides = this.rideService.getRides();
  activeFilter = signal<string>('All');

  filters = ['All', 'Roller Coaster', 'Water Ride', 'Spinning Ride', 'Drop Tower', 'Family Ride'];

  get filteredRides(): Ride[] {
    if (this.activeFilter() === 'All') return this.allRides;
    return this.allRides.filter(r => r.category === this.activeFilter());
  }

  setFilter(f: string) {
    this.activeFilter.set(f);
  }
}
