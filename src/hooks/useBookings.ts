import { useState, useEffect } from 'react';
import { Booking } from '../types';
import { toast } from 'react-hot-toast';

export const useBookings = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('salon_bookings');
    if (saved) {
      setBookings(JSON.parse(saved));
    }
  }, []);

  const saveBookings = (newBookings: Booking[]) => {
    setBookings(newBookings);
    localStorage.setItem('salon_bookings', JSON.stringify(newBookings));
  };

  const addBooking = (booking: Omit<Booking, 'id' | 'status' | 'createdAt'>) => {
    const newBooking: Booking = {
      ...booking,
      id: Math.random().toString(36).substr(2, 9),
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    saveBookings([...bookings, newBooking]);
    toast.success('Booking request sent! We will contact you soon.');
    return newBooking;
  };

  const updateBookingStatus = (id: string, status: Booking['status']) => {
    const updated = bookings.map(b => b.id === id ? { ...b, status } : b);
    saveBookings(updated);
    toast.success(`Booking ${status}`);
  };

  const deleteBooking = (id: string) => {
    const updated = bookings.filter(b => b.id !== id);
    saveBookings(updated);
    toast.success('Booking deleted');
  };

  return { bookings, addBooking, updateBookingStatus, deleteBooking };
};
