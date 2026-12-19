import { createContext, useContext, useMemo, useRef, useState } from 'react';

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const [bookingCar, setBookingCar] = useState(null);
  const returnFocusRef = useRef(null);

  const openBooking = (car, triggerElement) => {
    returnFocusRef.current = triggerElement ?? document.activeElement;
    setBookingCar(car);
  };

  const closeBooking = () => setBookingCar(null);

  const value = useMemo(
    () => ({
      bookingCar,
      openBooking,
      closeBooking,
      returnFocusRef,
    }),
    [bookingCar],
  );

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used inside BookingProvider');
  }
  return context;
}
