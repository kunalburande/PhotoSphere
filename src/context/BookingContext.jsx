import React, { createContext, useState } from 'react';

export const BookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState(null);

  const resetBooking = () => {
    setSelectedService(null);
    setSelectedDate(null);
    setSelectedTimeSlot(null);
  };

  return (
    <BookingContext.Provider
      value={{
        selectedService,
        setSelectedService,
        selectedDate,
        setSelectedDate,
        selectedTimeSlot,
        setSelectedTimeSlot,
        resetBooking
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => React.useContext(BookingContext);