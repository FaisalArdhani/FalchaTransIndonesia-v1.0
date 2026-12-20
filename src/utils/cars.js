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

  const queryTerms = normalizedQuery.split(' ');

  return source.filter((car) => {
    const searchableText = normalize(
      [car.brand, car.model, car.category].filter(Boolean).join(' '),
    );

    return queryTerms.every((term) => searchableText.includes(term));
  });
}