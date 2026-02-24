import { Injectable } from '@angular/core';

export interface Ride {
  id: number;
  name: string;
  description: string;
  image: string;
  thrillLevel: 'Mild' | 'Moderate' | 'Intense' | 'Extreme';
  category: string;
  height: string;
  duration: string;
  emoji: string;
  badge?: string;
}

@Injectable({ providedIn: 'root' })
export class RideService {
  private rides: Ride[] = [
    {
      id: 1,
      name: 'Cyclone Fury',
      description: 'Brace yourself for a 90mph white-knuckle roller coaster with 5 inversions and a breathtaking 200-foot drop!',
      image: 'https://images.unsplash.com/photo-1560711753-bb49e14e8bdb?w=600&q=80',
      thrillLevel: 'Extreme',
      category: 'Roller Coaster',
      height: '48"+ required',
      duration: '3 min',
      emoji: '🎢',
      badge: '🔥 Fan Favorite'
    },
    {
      id: 2,
      name: 'Aqua Vortex',
      description: 'Plunge through twisting water tunnels in this soaking-wet river ride. Cool off while experiencing heart-racing drops!',
      image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&q=80',
      thrillLevel: 'Intense',
      category: 'Water Ride',
      height: '42"+ required',
      duration: '5 min',
      emoji: '💧',
    },
    {
      id: 3,
      name: 'Galaxy Spinner',
      description: 'Spin in zero-gravity pods through a cosmic tunnel of lights and sound. Perfect for the whole family!',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
      thrillLevel: 'Moderate',
      category: 'Spinning Ride',
      height: '36"+ required',
      duration: '4 min',
      emoji: '🚀',
      badge: '⭐ New Ride'
    },
    {
      id: 4,
      name: 'Sky Drop',
      description: 'Rise 150 feet into the sky then experience freefall at over 60mph. The view is amazing… if you dare look!',
      image: 'https://images.unsplash.com/photo-1567942712661-82b9b407abbf?w=600&q=80',
      thrillLevel: 'Extreme',
      category: 'Drop Tower',
      height: '54"+ required',
      duration: '2 min',
      emoji: '🌩️',
    },
    {
      id: 5,
      name: 'Enchanted Forest',
      description: 'A magical slow boat ride through an enchanted forest. Perfect for young children and families.',
      image: 'https://images.unsplash.com/photo-1478827387698-1527e1234561?w=600&q=80',
      thrillLevel: 'Mild',
      category: 'Family Ride',
      height: 'All heights',
      duration: '6 min',
      emoji: '🌲',
      badge: '👨‍👩‍👧 Family Pick'
    },
    {
      id: 6,
      name: 'Thunder Mine',
      description: 'A wild mine cart adventure through dark tunnels, sharp turns, and unexpected surprises around every corner.',
      image: 'https://images.unsplash.com/photo-1487956382158-bb926046304a?w=600&q=80',
      thrillLevel: 'Moderate',
      category: 'Roller Coaster',
      height: '42"+ required',
      duration: '4 min',
      emoji: '⛏️',
    },
  ];

  getRides(): Ride[] {
    return this.rides;
  }

  getRideById(id: number): Ride | undefined {
    return this.rides.find(r => r.id === id);
  }
}
