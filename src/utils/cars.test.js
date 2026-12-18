import { describe, expect, it } from 'vitest';
import { CARS } from '../data/cars.js';
import { searchCars } from './cars.js';

describe('searchCars', () => {
  it('finds cars by brand with extra spaces', () => {
    expect(searchCars('  toy   ', CARS).map((car) => car.id)).toContain(
      'toyota-avanza',
    );
  });

  it('finds cars by category without case sensitivity', () => {
    expect(searchCars('suv', CARS).every((car) => car.category === 'SUV')).toBe(
      true,
    );
  });

  it('returns all cars for an empty query', () => {
    expect(searchCars('', CARS)).toHaveLength(CARS.length);
  });
});
