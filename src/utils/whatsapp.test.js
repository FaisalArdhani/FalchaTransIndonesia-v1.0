import { describe, expect, it } from 'vitest';
import {
  buildBookingMessage,
  isValidEmail,
  isValidPhone,
  normalizePhone,
} from './whatsapp.js';
import {
  addMonths,
  isPastDate,
  parseLocalISO,
  toLocalISO,
} from './date.js';

describe('booking utilities', () => {
  it.each([
    ['081234567890', '6281234567890'],
    ['6281234567890', '6281234567890'],
    ['+6281234567890', '6281234567890'],
  ])('normalizes %s', (input, expected) => {
    expect(normalizePhone(input)).toBe(expected);
    expect(isValidPhone(input)).toBe(true);
  });

  it('validates email format', () => {
    expect(isValidEmail('nama@example.com')).toBe(true);
    expect(isValidEmail('nama@example')).toBe(false);
  });

  it('builds a complete booking message', () => {
    const message = buildBookingMessage(
      {
        brand: 'Toyota',
        model: 'Avanza',
        category: 'MPV',
      },
      {
        name: 'Budi',
        phone: '081234567890',
        email: 'budi@example.com',
        tripType: 'Luar kota',
        destination: 'Bandung',
        date: '2027-01-05',
        notes: 'Ambil pagi',
      },
    );

    expect(message).toContain('Toyota Avanza (MPV)');
    expect(message).toContain('Jenis perjalanan: Luar kota');
    expect(message).toContain('Tanggal keberangkatan: Selasa, 5 Januari 2027');
    expect(message).toContain('Catatan: Ambil pagi');
  });

  it('omits notes when empty', () => {
    const message = buildBookingMessage(
      { brand: 'Honda', model: 'Brio', category: 'City Car' },
      {
        name: 'Ani',
        phone: '6281234567890',
        email: 'ani@example.com',
        tripType: 'Dalam kota',
        destination: 'Tangerang',
        date: '2027-01-05',
        notes: '',
      },
    );

    expect(message).not.toContain('Catatan:');
  });

  it('uses local date values without timezone conversion', () => {
    const date = new Date(2027, 0, 5, 0, 1);
    expect(toLocalISO(date)).toBe('2027-01-05');
    expect(parseLocalISO('2027-01-05')?.getDate()).toBe(5);
  });

  it('does not allow a past date', () => {
    const today = new Date(2027, 0, 5, 12);
    expect(isPastDate('2027-01-04', today)).toBe(true);
    expect(isPastDate('2027-01-05', today)).toBe(false);
  });

  it('moves month without timezone or day-loss bugs', () => {
    expect(toLocalISO(addMonths(new Date(2027, 0, 31), 1))).toBe(
      '2027-02-28',
    );
  });
});
