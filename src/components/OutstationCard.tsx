import { useState } from 'react';
import './OutstationCard.css';

interface OutstationCardProps {
  name: string;
  image: string;
  pricePerKm: number;
  capacity: string;
  driverBata: number;
  features?: string[];
}

const OutstationCard = ({ 
  name, 
  image, 
  pricePerKm, 
  capacity, 
  driverBata,
  features = ['A/C'] 
}: OutstationCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleBook = () => {
    const phoneNumber = '917349519354';
    const message = `Hello! I would like to book an *Outstation Cab* service.\n\n*Vehicle Details:*\n🚗 ${name}\n💰 Price: ₹${pricePerKm}/KM\n👥 ${capacity}\n💵 Driver Bata: ₹${driverBata}\n\nPlease provide more details about my trip and confirm the booking.`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div 
      className="outstation-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="outstation-image-container">
        <img src={image} alt={name} className="outstation-image" loading="lazy" />
        <div className="outstation-overlay"></div>
      </div>
      <div className="outstation-content">
        <h3 className="outstation-name">{name}</h3>
        <div className="outstation-features">
          {features.map((feature, index) => (
            <span key={index} className="outstation-feature-badge">
              {feature}
            </span>
          ))}
        </div>
        <div className="outstation-pricing">
          <div className="price-row">
            <span className="price-label">A/C Price:</span>
            <span className="price-value">₹{pricePerKm}/KM</span>
          </div>
        </div>
        <div className="outstation-capacity">{capacity}</div>
        <div className="outstation-driver-bata">
          <span className="bata-label">Driver Bata:</span>
          <span className="bata-value">₹{driverBata}</span>
        </div>
        <button 
          className="outstation-book-button" 
          onClick={handleBook}
          aria-label={`Book ${name} for outstation`}
        >
          <span className="book-text">BOOK NOW</span>
          <span className="book-icon">→</span>
        </button>
      </div>
    </div>
  );
};

export default OutstationCard;

