import { describe, expect, it } from 'vitest';
import { CARS } from '../data/cars.js';
import { searchCars } from './cars.js';

describe('searchCars', () => {
  it('finds cars by brand with extra spaces', () => {
    expect(searchCars('  toy   ', CARS).map((car) => car.id)).toContain(
      'toyota-avanza-2022-2026',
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

  it('uses the in-city price list', () => {
    const avanza = CARS.find((car) => car.id === 'toyota-avanza-2022-2026');
    const brio = CARS.find((car) => car.id === 'honda-brio');

    expect(avanza?.price).toBe(800000);
    expect(brio?.price).toBe(500000);
  });

  it('contains every in-city price-list entry', () => {
    expect(CARS).toHaveLength(37);
  });

  it('can still find a car by its variant or year', () => {
    expect(searchCars('facelift', CARS).map((car) => car.id)).toContain(
      'toyota-alphard-facelift-gen-3',
    );
    expect(searchCars('2016', CARS).map((car) => car.id)).toContain(
      'daihatsu-xenia-2016-2021',
    );
  });
});

describe('car data', () => {
  it('has exactly four featured cars to fill the home grid', () => {
    expect(CARS.filter((car) => car.featured)).toHaveLength(4);
  });

  it('has unique ids', () => {
    expect(new Set(CARS.map((car) => car.id)).size).toBe(CARS.length);
  });

  it('keeps the full model name equal to short name + variant', () => {
    CARS.filter((car) => car.short).forEach((car) => {
      const rebuilt = `${car.short} ${car.variant}`.trim();
      expect(car.model, car.id).toBe(rebuilt);
    });
  });
});
