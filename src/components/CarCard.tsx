import { useBooking } from "../contexts/BookingContext";
import "./CarCard.css";

interface CarCardProps {
  name: string;
  image: string;
  price: number;
  capacity: string;
  features?: string[];
  //my first change
}

const CarCard = ({
  name,
  image,
  price,
  capacity,
  features = ["A/C"],
}: CarCardProps) => {
  const { openModal } = useBooking();

  const handleBook = () => {
    // Map car name to vehicle option
    const vehicleMap: { [key: string]: string } = {
      "Sedan Prime": "Sedan A/C",
      "SUV Base": "SUV Ertiga",
      "Innova Crysta": "Innova Crysta",
      "Innova Hycross": "Innova Hycross Hybrid",
    };

    openModal({
      bookingType: "Airport taxi",
      vehicle: vehicleMap[name] || name,
      serviceType: "airport",
    });
  };

  return (
    <div className="car-card">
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
        <div className="car-price">₹ {price.toLocaleString("en-IN")}</div>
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
