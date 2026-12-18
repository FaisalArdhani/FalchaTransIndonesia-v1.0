import { CARS } from '../data/cars.js';

const normalize = (value) =>
  String(value ?? '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');

export function searchCars(query, source = CARS) {
  const normalizedQuery = normalize(query);

  if (!normalizedQuery) {
    return source;
  }

  return source.filter((car) =>
    [car.brand, car.model, car.category]
      .map(normalize)
      .some((field) => field.includes(normalizedQuery)),
  );
}
