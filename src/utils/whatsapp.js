import { BUSINESS_NAME, WA_NUMBER } from '../config.js';

export function buildWaLink(car) {
  const message = `Halo ${BUSINESS_NAME}, saya ingin memesan ${car.brand} ${car.model} (${car.category}). Mohon info ketersediaan dan harganya.`;
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildContactWaLink() {
  const message = `Halo ${BUSINESS_NAME}, saya ingin menanyakan ketersediaan dan harga mobil.`;
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}
