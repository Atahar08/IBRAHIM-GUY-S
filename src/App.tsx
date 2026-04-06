import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Blog from './components/Blog';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import BookingModal from './components/BookingModal';
import AdminDashboard from './components/AdminDashboard';

const MainSite = ({ onOpenBooking }: { onOpenBooking: () => void }) => (
  <div className="min-h-screen bg-black text-white selection:bg-[#D4AF37] selection:text-black">
    <Header onOpenBooking={onOpenBooking} />
    <main>
      <Hero onOpenBooking={onOpenBooking} />
      <About />
      <Services />
      <Gallery />
      <Blog />
      <Reviews />
      <Contact />
    </main>
    <Footer />
    <ChatBot />
  </div>
);

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <BrowserRouter>
      <Toaster position="top-right" toastOptions={{
        style: {
          background: '#1a1a1a',
          color: '#fff',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        },
      }} />
      
      <Routes>
        <Route path="/" element={<MainSite onOpenBooking={() => setIsBookingOpen(true)} />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>

      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </BrowserRouter>
  );
}
