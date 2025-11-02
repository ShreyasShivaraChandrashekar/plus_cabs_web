import { useState } from 'react';
import './RentalCard.css';

interface RentalCardProps {
  name: string;
  image: string;
  price: number;
  capacity: string;
  serviceDetails: string;
  features?: string[];
}

const RentalCard = ({ 
  name, 
  image, 
  price, 
  capacity, 
  serviceDetails,
  features = ['A/C'] 
}: RentalCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleBook = () => {
    const phoneNumber = '917349519354';
    const message = `Hello! I would like to book a *Rental Cab* service.\n\n*Vehicle Details:*\n🚗 ${name}\n💰 Price: ₹${price.toLocaleString('en-IN')}\n⏰ ${serviceDetails}\n👥 ${capacity}\n\nPlease confirm the availability and provide booking details.`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div 
      className="rental-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="rental-image-container">
        <img src={image} alt={name} className="rental-image" loading="lazy" />
        <div className="rental-overlay"></div>
      </div>
      <div className="rental-content">
        <h3 className="rental-name">{name}</h3>
        <div className="rental-service-details">
          <span className="service-text">{serviceDetails}</span>
        </div>
        <div className="rental-features">
          {features.map((feature, index) => (
            <span key={index} className="rental-feature-badge">
              {feature}
            </span>
          ))}
        </div>
        <div className="rental-price">₹ {price.toLocaleString('en-IN')}</div>
        <div className="rental-capacity">{capacity}</div>
        <button 
          className="rental-book-button" 
          onClick={handleBook}
          aria-label={`Book ${name} for rental`}
        >
          <span className="book-text">BOOK NOW</span>
          <span className="book-icon">→</span>
        </button>
      </div>
    </div>
  );
};

export default RentalCard;

