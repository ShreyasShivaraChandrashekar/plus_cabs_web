import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

interface BookingModalData {
  bookingType?: string;
  vehicle?: string;
  serviceType?: string;
}

interface BookingContextType {
  isOpen: boolean;
  modalData: BookingModalData | null;
  openModal: (data?: BookingModalData) => void;
  closeModal: () => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [modalData, setModalData] = useState<BookingModalData | null>(null);

  const openModal = (data?: BookingModalData) => {
    setModalData(data || null);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setModalData(null);
  };

  return (
    <BookingContext.Provider value={{ isOpen, modalData, openModal, closeModal }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBooking must be used within BookingProvider');
  }
  return context;
};

