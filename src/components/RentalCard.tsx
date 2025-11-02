import { useBooking } from '../contexts/BookingContext';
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
  const { openModal } = useBooking();

  const handleBook = () => {
    // Map car name to vehicle option
    const vehicleMap: { [key: string]: string } = {
      'Sedan Prime': 'Sedan A/C',
      'SUV Base': 'SUV Ertiga',
      'Innova Crysta': 'Innova Crysta',
      'Innova Hycross': 'Innova Hycross Hybrid',
      'Tempo Traveller': 'Tempo Traveller'
    };

    openModal({
      bookingType: 'Local taxi',
      vehicle: vehicleMap[name] || name,
      serviceType: 'rental'
    });
  };

  return (
    <div className="rental-card">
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

