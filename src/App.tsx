import Header from './components/Header';
import Hero from './components/Hero';
import ServiceTabs from './components/ServiceTabs';
import Testimonials from './components/Testimonials';
import ContactUs from './components/ContactUs';
import Footer from './components/Footer';
import BookingForm from './components/BookingForm';
import { BookingProvider, useBooking } from './contexts/BookingContext';
import './App.css';

function AppContent() {
  const { isOpen, modalData, closeModal } = useBooking();

  return (
    <div className="app">
      <Header />
      <div id="hero">
        <Hero />
      </div>
      <div id="services">
        <ServiceTabs />
      </div>
      <div id="testimonials">
        <Testimonials />
      </div>
      <div id="contact">
        <ContactUs />
      </div>
      <Footer />
      <BookingForm isOpen={isOpen} onClose={closeModal} initialData={modalData || undefined} />
    </div>
  );
}

function App() {
  return (
    <BookingProvider>
      <AppContent />
    </BookingProvider>
  );
}

export default App;
