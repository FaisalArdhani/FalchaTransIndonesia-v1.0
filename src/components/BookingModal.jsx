import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { useBooking } from '../context/BookingContext.jsx';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock.js';
import { useFocusTrap } from '../hooks/useFocusTrap.js';
import {
  MOTION_DURATION,
  MOTION_EASE,
} from '../lib/motion.js';
import {
  buildBookingWaLink,
  isValidEmail,
  isValidPhone,
  normalizePhone,
} from '../utils/whatsapp.js';
import { isPastDate } from '../utils/date.js';
import { formatRupiah } from '../utils/format.js';
import { CarImage } from './CarImage.jsx';
import { WhatsAppIcon } from './WhatsAppIcon.jsx';
import { BookingDatePicker } from './BookingDatePicker.jsx';
import { BookingTripType } from './BookingTripType.jsx';

const EMPTY_FORM = {
  name: '',
  phone: '',
  email: '',
  tripType: '',
  destination: '',
  date: '',
  notes: '',
};

function validateField(field, value) {
  switch (field) {
    case 'name':
      if (!value.trim()) return 'Nama lengkap wajib diisi.';
      if (value.trim().length < 2) return 'Nama minimal 2 karakter.';
      return '';
    case 'phone':
      if (!value.trim()) return 'Nomor WhatsApp wajib diisi.';
      if (!isValidPhone(value)) {
        return 'Gunakan format 08xx, 628xx, atau +628xx (9-13 digit setelah kode negara).';
      }
      return '';
    case 'email':
      if (!value.trim()) return 'Email wajib diisi.';
      if (!isValidEmail(value)) return 'Format email belum sesuai.';
      return '';
    case 'tripType':
      return value ? '' : 'Pilih jenis perjalanan.';
    case 'destination':
      return value.trim() ? '' : 'Lokasi tujuan wajib diisi.';
    case 'date':
      if (!value) return 'Tanggal keberangkatan wajib dipilih.';
      if (isPastDate(value)) return 'Tanggal keberangkatan tidak boleh sebelum hari ini.';
      return '';
    case 'notes':
      return value.length > 200 ? 'Catatan maksimal 200 karakter.' : '';
    default:
      return '';
  }
}

export function BookingModal() {
  const reduceMotion = useReducedMotion();
  const {
    bookingCar,
    closeBooking,
    returnFocusRef,
  } = useBooking();
  const modalRef = useRef(null);
  const nameRef = useRef(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [openControl, setOpenControl] = useState(null);
  const [processing, setProcessing] = useState(false);
  const [fallbackUrl, setFallbackUrl] = useState('');

  useBodyScrollLock(Boolean(bookingCar));
  useFocusTrap(modalRef, Boolean(bookingCar));

  useEffect(() => {
    if (!bookingCar) return undefined;

    setForm(EMPTY_FORM);
    setErrors({});
    setOpenControl(null);
    setProcessing(false);
    setFallbackUrl('');
    window.requestAnimationFrame(() => nameRef.current?.focus());

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeBooking();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
      returnFocusRef.current?.focus();
    };
  }, [bookingCar, closeBooking, returnFocusRef]);

  const handleChange = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: '' }));
  };

  const handleBlur = (field) => {
    const error = validateField(field, form[field]);
    setErrors((current) => ({ ...current, [field]: error }));

    if (field === 'phone' && !error) {
      setForm((current) => ({
        ...current,
        phone: normalizePhone(current.phone),
      }));
    }
  };

  const focusFirstError = (nextErrors) => {
    const order = [
      'name',
      'phone',
      'email',
      'tripType',
      'destination',
      'date',
      'notes',
    ];
    const first = order.find((field) => nextErrors[field]);
    if (!first) return;

    window.requestAnimationFrame(() =>
      document
        .querySelector(`[data-booking-field="${first}"]`)
        ?.focus(),
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    Object.keys(EMPTY_FORM).forEach((field) => {
      const error = validateField(field, form[field]);
      if (error) nextErrors[field] = error;
    });

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      focusFirstError(nextErrors);
      return;
    }

    setProcessing(true);
    const normalizedForm = {
      ...form,
      phone: normalizePhone(form.phone),
    };
    const url = buildBookingWaLink(bookingCar, normalizedForm);
    const popup = window.open(url, '_blank');

    if (popup) {
      popup.opener = null;
      closeBooking();
    } else {
      setFallbackUrl(url);
      setProcessing(false);
    }
  };

  const setDateOpen = (nextOpen) => {
    setOpenControl(nextOpen ? 'date' : null);
  };
  const setTripOpen = (nextOpen) =>
    setOpenControl(nextOpen ? 'trip' : null);

  return (
    <AnimatePresence>
      {bookingCar && (
        <motion.div
          className="booking-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: reduceMotion
                ? MOTION_DURATION.reducedFade
                : MOTION_DURATION.modalOut,
              ease: MOTION_EASE,
            },
          }}
          transition={{
            duration: reduceMotion
              ? MOTION_DURATION.reducedFade
              : MOTION_DURATION.modalIn,
          }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeBooking();
          }}
        >
          <motion.section
            ref={modalRef}
            className="booking-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-modal-title"
            tabIndex="-1"
            initial={
              reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }
            }
            transition={{
              duration: reduceMotion
                ? MOTION_DURATION.reducedFade
                : MOTION_DURATION.modalIn,
              ease: MOTION_EASE,
            }}
          >
            <button
              className="booking-modal__close"
              type="button"
              aria-label="Tutup form pemesanan"
              onClick={closeBooking}
            >
              ×
            </button>

            <header className="booking-modal__header">
              <p>Form Pemesanan</p>
              <h2 id="booking-modal-title">Lengkapi data perjalanan</h2>
            </header>

            <div className="booking-summary">
              <CarImage
                className="booking-summary__image"
                src={bookingCar.image}
                alt={`${bookingCar.brand} ${bookingCar.model}`}
                fallbackLabel={`${bookingCar.brand} ${bookingCar.model}`}
              />
              <div>
                <strong>{bookingCar.brand} {bookingCar.model}</strong>
                <span>{bookingCar.category}</span>
                <b>{formatRupiah(bookingCar.price)} / hari</b>
              </div>
            </div>

            <form className="booking-form" onSubmit={handleSubmit} noValidate>
              <label>
                <span>Nama lengkap</span>
                <input
                  ref={nameRef}
                  data-booking-field="name"
                  value={form.name}
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'booking-name-error' : undefined}
                  onChange={(event) => handleChange('name', event.target.value)}
                  onBlur={() => handleBlur('name')}
                />
                {errors.name && (
                  <small id="booking-name-error" role="alert">
                    {errors.name}
                  </small>
                )}
              </label>

              <label>
                <span>Nomor WhatsApp</span>
                <input
                  data-booking-field="phone"
                  value={form.phone}
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="08xx atau +628xx"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'booking-phone-error' : undefined}
                  onChange={(event) => handleChange('phone', event.target.value)}
                  onBlur={() => handleBlur('phone')}
                />
                {errors.phone && (
                  <small id="booking-phone-error" role="alert">
                    {errors.phone}
                  </small>
                )}
              </label>

              <label>
                <span>Email</span>
                <input
                  data-booking-field="email"
                  value={form.email}
                  type="email"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'booking-email-error' : undefined}
                  onChange={(event) => handleChange('email', event.target.value)}
                  onBlur={() => handleBlur('email')}
                />
                {errors.email && (
                  <small id="booking-email-error" role="alert">
                    {errors.email}
                  </small>
                )}
              </label>

              <div className="booking-field">
                <span>Jenis perjalanan</span>
                <BookingTripType
                  value={form.tripType}
                  error={errors.tripType}
                  open={openControl === 'trip'}
                  onOpenChange={setTripOpen}
                  onChange={(value) => handleChange('tripType', value)}
                  onBlur={() => handleBlur('tripType')}
                />
              </div>

              <label>
                <span>
                  {form.tripType === 'Dalam kota'
                    ? 'Area tujuan'
                    : 'Kota tujuan'}
                </span>
                <input
                  data-booking-field="destination"
                  value={form.destination}
                  placeholder={
                    form.tripType === 'Dalam kota'
                      ? 'Contoh: Tangerang'
                      : 'Contoh: Jakarta, Bandung, Bali'
                  }
                  aria-invalid={Boolean(errors.destination)}
                  aria-describedby={
                    errors.destination ? 'booking-destination-error' : undefined
                  }
                  onChange={(event) =>
                    handleChange('destination', event.target.value)
                  }
                  onBlur={() => handleBlur('destination')}
                />
                {errors.destination && (
                  <small id="booking-destination-error" role="alert">
                    {errors.destination}
                  </small>
                )}
              </label>

              <div className="booking-field">
                <span>Tanggal keberangkatan</span>
                <BookingDatePicker
                  value={form.date}
                  error={errors.date}
                  open={openControl === 'date'}
                  onOpenChange={setDateOpen}
                  onChange={(value) => handleChange('date', value)}
                  onBlur={() => handleBlur('date')}
                />
              </div>

              <label>
                <span>Catatan <small>(opsional)</small></span>
                <textarea
                  data-booking-field="notes"
                  value={form.notes}
                  rows="3"
                  maxLength="200"
                  aria-invalid={Boolean(errors.notes)}
                  aria-describedby={errors.notes ? 'booking-notes-error' : undefined}
                  onChange={(event) => handleChange('notes', event.target.value)}
                  onBlur={() => handleBlur('notes')}
                />
                <span className="booking-count">{form.notes.length}/200</span>
                {errors.notes && (
                  <small id="booking-notes-error" role="alert">
                    {errors.notes}
                  </small>
                )}
              </label>

              <button
                className="button button--whatsapp booking-submit"
                type="submit"
                disabled={processing}
              >
                <WhatsAppIcon />
                {processing ? 'Memproses...' : 'Lanjut ke WhatsApp'}
              </button>

              <p className="booking-note">
                Data hanya dipakai untuk membuat pesan WhatsApp dan tidak kami
                simpan di website ini.
              </p>
              <p className="booking-note">
                Pesan hanya terkirim setelah Anda menekan kirim di WhatsApp.
              </p>

              {fallbackUrl && (
                <a
                  className="booking-fallback"
                  href={fallbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Buka WhatsApp
                </a>
              )}
            </form>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
