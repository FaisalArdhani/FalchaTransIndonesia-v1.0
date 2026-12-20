export function formatRupiah(value) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatPassengerCapacity(seats) {
  const capacity = String(seats ?? '').match(/\d+(?:[–-]\d+)?/);
  if (!capacity) return 'Sesuai kapasitas mobil';

  const range = capacity[0].split(/[–-]/).map(Number);
  const passengers = range.map((count) => Math.max(0, count - 1));
  return `${passengers.join('–')} penumpang`;
}
