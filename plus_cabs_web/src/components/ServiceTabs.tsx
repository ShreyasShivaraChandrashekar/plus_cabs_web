import { useState } from 'react';
import CarCard from './CarCard';
import OutstationCard from './OutstationCard';
import RentalCard from './RentalCard';
import './ServiceTabs.css';

interface ServiceTabsProps {
  onTabChange?: (tab: string) => void;
}

const ServiceTabs = ({ onTabChange }: ServiceTabsProps) => {
  const [activeTab, setActiveTab] = useState('airport');

  const tabs = [
    { id: 'airport', label: 'Airport' },
    { id: 'outstation', label: 'Outstation' },
    { id: 'rentals', label: 'Rentals' },
  ];

  // Airport car options
  const airportCars = [
    {
      id: 1,
      name: 'Sedan Prime',
      image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80',
      price: 999,
      capacity: 'Capacity: 4+1(Toll Optional)',
      features: ['A/C']
    },
    {
      id: 2,
      name: 'SUV Base',
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
      price: 1699,
      capacity: 'Capacity: 6+1(Toll Optional)',
      features: ['A/C']
    },
    {
      id: 3,
      name: 'Innova Crysta',
      image: 'https://images.unsplash.com/photo-1520340356584-f9917d1fcb7f?w=800&q=80',
      price: 1999,
      capacity: 'Capacity: 7+1(Toll Optional)',
      features: ['A/C']
    },
    {
      id: 4,
      name: 'Innova Hycross',
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',
      price: 2499,
      capacity: 'Capacity: 7+1(Toll Optional)',
      features: ['A/C']
    }
  ];

  // Outstation car options
  const outstationCars = [
    {
      id: 1,
      name: 'Sedan Prime',
      image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80',
      pricePerKm: 12,
      capacity: 'Capacity: 4+1',
      driverBata: 350,
      features: ['A/C']
    },
    {
      id: 2,
      name: 'SUV Base',
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
      pricePerKm: 16,
      capacity: 'Capacity: 6+1',
      driverBata: 450,
      features: ['A/C']
    },
    {
      id: 3,
      name: 'Innova Crysta',
      image: 'https://images.unsplash.com/photo-1520340356584-f9917d1fcb7f?w=800&q=80',
      pricePerKm: 19,
      capacity: 'Capacity: 7+1',
      driverBata: 500,
      features: ['A/C']
    },
    {
      id: 4,
      name: 'Innova Hycross',
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',
      pricePerKm: 22,
      capacity: 'Capacity: 7+1',
      driverBata: 500,
      features: ['A/C']
    },
    {
      id: 5,
      name: 'Tempo Traveller',
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80',
      pricePerKm: 22,
      capacity: 'Capacity: 12+1',
      driverBata: 600,
      features: ['A/C']
    },
    {
      id: 6,
      name: 'Mini Bus',
      image: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=800&q=80',
      pricePerKm: 35,
      capacity: 'Capacity: 21 seater',
      driverBata: 600,
      features: ['A/C']
    }
  ];

  // Rental car options
  const rentalCars = [
    {
      id: 1,
      name: 'Sedan Prime',
      image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80',
      price: 2100,
      capacity: 'Capacity: 4+1 (Toll & Parking Optional)',
      serviceDetails: '8 Hr & 80 Kms A/C',
      features: ['A/C']
    },
    {
      id: 2,
      name: 'SUV Base',
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80',
      price: 3000,
      capacity: 'Capacity: 6+1 (Toll & Parking Optional)',
      serviceDetails: '8 Hr & 80 Kms A/C',
      features: ['A/C']
    },
    {
      id: 3,
      name: 'Innova Crysta',
      image: 'https://images.unsplash.com/photo-1520340356584-f9917d1fcb7f?w=800&q=80',
      price: 3500,
      capacity: 'Capacity: 7+1 (Toll & Parking Optional)',
      serviceDetails: '8 Hr & 80 Kms A/C',
      features: ['A/C']
    },
    {
      id: 4,
      name: 'Innova Hycross',
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80',
      price: 3999,
      capacity: 'Capacity: 7+1 (Toll & Parking Optional)',
      serviceDetails: '8 Hr & 80 Kms A/C',
      features: ['A/C']
    },
    {
      id: 5,
      name: 'Tempo Traveller',
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80',
      price: 4999,
      capacity: 'Capacity: 12+1 (Toll & Parking Optional)',
      serviceDetails: '8 Hr & 80 Kms A/C',
      features: ['A/C']
    }
  ];

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
    onTabChange?.(tabId);
  };

  return (
    <section className="service-tabs-section">
      <div className="tabs-container">
        <div className="tabs-wrapper">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => handleTabClick(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="tab-content">
          <div className={`tab-panel ${activeTab === 'airport' ? 'active' : ''}`}>
            <div className="panel-header">
              <h2>Airport Cab Services</h2>
              <p>Reliable and comfortable airport transfers. Book your ride to or from the airport with ease.</p>
            </div>
            <div className="cars-grid">
              {airportCars.map((car) => (
                <CarCard
                  key={car.id}
                  name={car.name}
                  image={car.image}
                  price={car.price}
                  capacity={car.capacity}
                  features={car.features}
                />
              ))}
            </div>
          </div>
          <div className={`tab-panel ${activeTab === 'outstation' ? 'active' : ''}`}>
            <div className="panel-header">
              <h2>Outstation Cab Services</h2>
              <p>Plan your long-distance trips with our outstation cab services. Comfortable rides for your journey.</p>
            </div>
            <div className="cars-grid">
              {outstationCars.map((car) => (
                <OutstationCard
                  key={car.id}
                  name={car.name}
                  image={car.image}
                  pricePerKm={car.pricePerKm}
                  capacity={car.capacity}
                  driverBata={car.driverBata}
                  features={car.features}
                />
              ))}
            </div>
          </div>
          <div className={`tab-panel ${activeTab === 'rentals' ? 'active' : ''}`}>
            <div className="panel-header">
              <h2>Local Taxi Services</h2>
              <p>Rent a car for hours or days. Perfect for city tours and flexible travel plans.</p>
            </div>
            <div className="cars-grid">
              {rentalCars.map((car) => (
                <RentalCard
                  key={car.id}
                  name={car.name}
                  image={car.image}
                  price={car.price}
                  capacity={car.capacity}
                  serviceDetails={car.serviceDetails}
                  features={car.features}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceTabs;

