import { useState, useEffect } from 'react';
import './BookingForm.css';

interface BookingFormProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: {
    bookingType?: string;
    vehicle?: string;
    serviceType?: string;
  };
}

const BookingForm = ({ isOpen, onClose, initialData }: BookingFormProps) => {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '+91',
    email: '',
    bookingType: initialData?.bookingType || '',
    vehicle: initialData?.vehicle || '',
    pickupPoint: '',
    dropoffPoint: '',
    pickupDate: '',
    dropoffDate: '',
    pickupTime: '',
    pickupTimeHour: '12',
    pickupTimeMinute: '00',
    pickupTimeAmPm: 'AM',
    tripType: 'one-way' as 'one-way' | 'round-trip',
    airportDirection: 'city-to-airport' as 'city-to-airport' | 'airport-to-city'
  });

  useEffect(() => {
    if (initialData) {
      setFormData(prev => ({
        ...prev,
        bookingType: initialData.bookingType || '',
        vehicle: initialData.vehicle || ''
      }));
    }
  }, [initialData]);

  // Auto-fill airport location based on direction
  useEffect(() => {
    if (formData.bookingType === 'Airport taxi') {
      if (formData.airportDirection === 'city-to-airport') {
        setFormData(prev => ({
          ...prev,
          dropoffPoint: 'KIA Airport Bangalore',
          pickupPoint: prev.pickupPoint === 'KIA Airport Bangalore' ? '' : prev.pickupPoint
        }));
      } else {
        setFormData(prev => ({
          ...prev,
          pickupPoint: 'KIA Airport Bangalore',
          dropoffPoint: prev.dropoffPoint === 'KIA Airport Bangalore' ? '' : prev.dropoffPoint
        }));
      }
    }
  }, [formData.bookingType, formData.airportDirection]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const updated = {
        ...prev,
        [name]: value
      };
      
      // Update pickupTime when hour, minute, or AM/PM changes
      if (name === 'pickupTimeHour' || name === 'pickupTimeMinute' || name === 'pickupTimeAmPm') {
        const hour = name === 'pickupTimeHour' ? value : prev.pickupTimeHour;
        const minute = name === 'pickupTimeMinute' ? value : prev.pickupTimeMinute;
        const amPm = name === 'pickupTimeAmPm' ? value : prev.pickupTimeAmPm;
        
        // Convert 12-hour to 24-hour format
        let hour24 = parseInt(hour);
        if (amPm === 'PM' && hour24 !== 12) {
          hour24 += 12;
        } else if (amPm === 'AM' && hour24 === 12) {
          hour24 = 0;
        }
        
        updated.pickupTime = `${hour24.toString().padStart(2, '0')}:${minute}`;
      }
      
      return updated;
    });
  };


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.name || !formData.mobile || !formData.email || !formData.bookingType || 
        !formData.vehicle || !formData.pickupPoint || !formData.dropoffPoint || 
        !formData.pickupDate || !formData.pickupTimeHour || !formData.pickupTimeMinute || !formData.pickupTimeAmPm) {
      alert('Please fill in all required fields');
      return;
    }

    if (formData.tripType === 'round-trip' && !formData.dropoffDate) {
      alert('Please select dropoff date for round trip');
      return;
    }

    // Construct WhatsApp message
    const phoneNumber = '917349519354';
    let message = `*Book Your Ride - ${formData.bookingType}*\n\n`;
    message += `*Personal Information:*\n`;
    message += `👤 Name: ${formData.name}\n`;
    message += `📱 Mobile: ${formData.mobile}\n`;
    message += `📧 Email: ${formData.email}\n\n`;
    message += `*Booking Details:*\n`;
    message += `🚗 Booking Type: ${formData.bookingType}\n`;
    message += `🚙 Vehicle: ${formData.vehicle}\n`;
    message += `📍 Pickup Point: ${formData.pickupPoint}\n`;
    message += `📍 Dropoff Point: ${formData.dropoffPoint}\n`;
    message += `📅 Pickup Date: ${formData.pickupDate}\n`;
    if (formData.tripType === 'round-trip') {
      message += `📅 Dropoff Date: ${formData.dropoffDate}\n`;
    }
    // Format time in 12-hour format
    const formattedTime = `${formData.pickupTimeHour}:${formData.pickupTimeMinute} ${formData.pickupTimeAmPm}`;
    message += `⏰ Pickup Time: ${formattedTime}\n`;
    message += `🔄 Trip Type: ${formData.tripType === 'round-trip' ? 'Round Trip' : 'One Way'}\n\n`;
    message += `Please confirm the availability and proceed with the booking.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Reset form and close
    setFormData({
      name: '',
      mobile: '+91',
      email: '',
      bookingType: '',
      vehicle: '',
      pickupPoint: '',
      dropoffPoint: '',
      pickupDate: '',
      dropoffDate: '',
      pickupTime: '',
      pickupTimeHour: '12',
      pickupTimeMinute: '00',
      pickupTimeAmPm: 'AM',
      tripType: 'one-way',
      airportDirection: 'city-to-airport'
    });
    onClose();
  };

  if (!isOpen) return null;

  const bookingTypeOptions = [
    'Airport taxi',
    'Innova taxi',
    'Outstation',
    'Local taxi'
  ];

  const vehicleOptions = [
    'Sedan A/C',
    'SUV Ertiga',
    'Innova Crysta',
    'Innova Hycross Hybrid',
    'Tempo Traveller',
    'All Types Bus'
  ];


  return (
    <div className="booking-modal-overlay" onClick={onClose}>
      <div className="booking-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="booking-modal-header">
          <h2 className="booking-modal-title">Book Your Ride</h2>
          <button className="booking-modal-close" onClick={onClose} aria-label="Close">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <form className="booking-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
                </svg>
                Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="mobile">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Mobile *
              </label>
              <input
                type="tel"
                id="mobile"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                required
                placeholder="+91"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="email">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="22,6 12,13 2,6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Email *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="bookingType">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <polyline points="14,2 14,8 20,8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Booking Type *
              </label>
              <select
                id="bookingType"
                name="bookingType"
                value={formData.bookingType}
                onChange={handleChange}
                required
              >
                <option value="">Select booking type</option>
                {bookingTypeOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="vehicle">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 17H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 15l-4-4 4-4M8 11h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Select Vehicle *
              </label>
              <select
                id="vehicle"
                name="vehicle"
                value={formData.vehicle}
                onChange={handleChange}
                required
              >
                <option value="">Select vehicle</option>
                {vehicleOptions.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>

          {formData.bookingType === 'Airport taxi' && (
            <div className="airport-direction-toggle">
              <button
                type="button"
                className={`direction-option ${formData.airportDirection === 'city-to-airport' ? 'active' : ''}`}
                onClick={() => setFormData(prev => ({ ...prev, airportDirection: 'city-to-airport' }))}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2"/>
                  <path d="M12 2v6M12 14v6M2 12h6M16 12h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                <span>City to Airport</span>
              </button>
              <button
                type="button"
                className={`direction-option ${formData.airportDirection === 'airport-to-city' ? 'active' : ''}`}
                onClick={() => setFormData(prev => ({ ...prev, airportDirection: 'airport-to-city' }))}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2"/>
                  <path d="M12 18v-6M12 6V2M18 12h-6M6 12H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                <span>Airport to City</span>
              </button>
            </div>
          )}

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="pickupPoint">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2"/>
                </svg>
                Pickup Point *
              </label>
              <input
                type="text"
                id="pickupPoint"
                name="pickupPoint"
                value={formData.pickupPoint}
                onChange={handleChange}
                required
                placeholder={formData.bookingType === 'Airport taxi' && formData.airportDirection === 'airport-to-city' ? 'KIA Airport Bangalore' : 'Enter pickup location'}
                readOnly={formData.bookingType === 'Airport taxi' && formData.airportDirection === 'airport-to-city'}
              />
            </div>

            <div className="form-group">
              <label htmlFor="dropoffPoint">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M9 9h6M9 15h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Dropoff Point *
              </label>
              <input
                type="text"
                id="dropoffPoint"
                name="dropoffPoint"
                value={formData.dropoffPoint}
                onChange={handleChange}
                required
                placeholder={formData.bookingType === 'Airport taxi' && formData.airportDirection === 'city-to-airport' ? 'KIA Airport Bangalore' : 'Enter dropoff location'}
                readOnly={formData.bookingType === 'Airport taxi' && formData.airportDirection === 'city-to-airport'}
              />
            </div>
          </div>

          <div className="trip-type-toggle">
            <button
              type="button"
              className={`trip-option ${formData.tripType === 'one-way' ? 'active' : ''}`}
              onClick={() => setFormData(prev => ({ ...prev, tripType: 'one-way', dropoffDate: '' }))}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12h14M12 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>One Way</span>
            </button>
            <button
              type="button"
              className={`trip-option ${formData.tripType === 'round-trip' ? 'active' : ''}`}
              onClick={() => setFormData(prev => ({ ...prev, tripType: 'round-trip' }))}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M2 12h20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Round Trip</span>
            </button>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="pickupDate">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
                  <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                Pickup Date *
              </label>
              <input
                type="date"
                id="pickupDate"
                name="pickupDate"
                value={formData.pickupDate}
                onChange={handleChange}
                required
              />
            </div>

            {formData.tripType === 'round-trip' && (
              <div className="form-group">
                <label htmlFor="dropoffDate">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2"/>
                    <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                  Dropoff Date *
                </label>
                <input
                  type="date"
                  id="dropoffDate"
                  name="dropoffDate"
                  value={formData.dropoffDate}
                  onChange={handleChange}
                  required={formData.tripType === 'round-trip'}
                  min={formData.pickupDate}
                />
              </div>
            )}

            <div className="form-group time-picker-group">
              <label htmlFor="pickupTimeHour">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                  <polyline points="12,6 12,12 16,14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Pickup Time *
              </label>
              <div className="time-picker-container">
                <select
                  id="pickupTimeHour"
                  name="pickupTimeHour"
                  value={formData.pickupTimeHour}
                  onChange={handleChange}
                  required
                  className="time-select"
                >
                  {Array.from({ length: 12 }, (_, i) => i + 1).map(hour => (
                    <option key={hour} value={hour.toString().padStart(2, '0')}>
                      {hour}
                    </option>
                  ))}
                </select>
                <span className="time-separator">:</span>
                <select
                  id="pickupTimeMinute"
                  name="pickupTimeMinute"
                  value={formData.pickupTimeMinute}
                  onChange={handleChange}
                  required
                  className="time-select"
                >
                  {['00', '15', '30', '45'].map(minute => (
                    <option key={minute} value={minute}>
                      {minute}
                    </option>
                  ))}
                </select>
                <select
                  id="pickupTimeAmPm"
                  name="pickupTimeAmPm"
                  value={formData.pickupTimeAmPm}
                  onChange={handleChange}
                  required
                  className="time-select am-pm-select"
                >
                  <option value="AM">AM</option>
                  <option value="PM">PM</option>
                </select>
              </div>
            </div>
          </div>

          <button type="submit" className="booking-submit-btn">
            Book Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;

