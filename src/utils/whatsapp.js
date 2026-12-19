import { BUSINESS_NAME, WA_NUMBER } from '../config.js';
import { formatLocalDate } from './date.js';

export function buildWaLink(car) {
  const message = `Halo ${BUSINESS_NAME}, saya ingin memesan ${car.brand} ${car.model} (${car.category}). Mohon info ketersediaan dan harganya.`;
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildContactWaLink() {
  const message = `Halo ${BUSINESS_NAME}, saya ingin menanyakan ketersediaan dan harga mobil.`;
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function normalizePhone(value) {
  const digits = String(value ?? '').replace(/\D/g, '');

  if (digits.startsWith('628')) {
    return digits;
  }

  if (digits.startsWith('08')) {
    return `62${digits.slice(1)}`;
  }

  return '';
}

export function isValidPhone(value) {
  const normalized = normalizePhone(value);
  return /^628\d{9,13}$/.test(normalized);
}

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(String(value ?? '').trim());
}

export function buildBookingMessage(car, form) {
  const phone = normalizePhone(form.phone);
  const lines = [
    'Halo Falcha Trans, saya ingin memesan mobil.',
    '',
    `Mobil: ${car.brand} ${car.model} (${car.category})`,
    `Nama: ${form.name.trim()}`,
    `No. WhatsApp: ${phone}`,
    `Email: ${form.email.trim()}`,
    `Jenis perjalanan: ${form.tripType}`,
    `Tujuan: ${form.destination.trim()}`,
    `Tanggal keberangkatan: ${formatLocalDate(form.date)}`,
  ];

  if (form.notes?.trim()) {
    lines.push(`Catatan: ${form.notes.trim()}`);
  }

  lines.push(
    '',
    'Mohon info ketersediaan dan harganya. Terima kasih.',
  );

  return lines.join('\n');
}

export function buildBookingWaLink(car, form) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    buildBookingMessage(car, form),
  )}`;
}
