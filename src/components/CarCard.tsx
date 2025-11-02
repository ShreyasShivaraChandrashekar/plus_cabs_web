import { useState } from 'react';
import './CarCard.css';

interface CarCardProps {
  name: string;
  image: string;
  price: number;
  capacity: string;
  features?: string[];
}

const CarCard = ({ name, image, price, capacity, features = ['A/C'] }: CarCardProps) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleBook = () => {
    const phoneNumber = '917349519354';
    const message = `Hello! I would like to book an *Airport Cab* service.\n\n*Vehicle Details:*\n🚗 ${name}\n💰 Price: ₹${price.toLocaleString('en-IN')}\n👥 ${capacity}\n\nPlease confirm the availability and booking details.`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div 
      className="car-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="car-image-container">
        <img src={image} alt={name} className="car-image" loading="lazy" />
        <div className="car-overlay"></div>
      </div>
      <div className="car-content">
        <h3 className="car-name">{name}</h3>
        <div className="car-features">
          {features.map((feature, index) => (
            <span key={index} className="feature-badge">
              {feature}
            </span>
          ))}
        </div>
        <div className="car-capacity">{capacity}</div>
        <div className="car-price">₹ {price.toLocaleString('en-IN')}</div>
        <button 
          className="book-button" 
          onClick={handleBook}
          aria-label={`Book ${name}`}
        >
          <span className="book-text">BOOK NOW</span>
          <span className="book-icon">→</span>
        </button>
      </div>
    </div>
  );
};

export default CarCard;

