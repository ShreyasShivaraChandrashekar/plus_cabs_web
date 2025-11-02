import { useState, useEffect } from 'react';
import './Hero.css';

interface HeroProps {
  images?: string[];
}

const Hero = ({ images = [] }: HeroProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Default placeholder images if none provided
  const defaultImages = [
    'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1920&q=80',
    'https://images.unsplash.com/photo-1506929562872-bb421503f21c?w=1920&q=80',
    'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1920&q=80',
    'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1920&q=80',
  ];
  
  const heroImages = images.length > 0 ? images : defaultImages;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 5000); // Auto-scroll every 5 seconds

    return () => clearInterval(interval);
  }, [heroImages.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? heroImages.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => 
      (prevIndex + 1) % heroImages.length
    );
  };

  return (
    <section className="hero-section">
      <div className="hero-carousel">
        <div className="hero-slides">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`hero-slide ${index === currentIndex ? 'active' : ''}`}
              style={{ backgroundImage: `url(${image})` }}
            >
              <div className="hero-overlay">
                <div className="hero-content">
                  <h1 className="hero-title">Premium Cab Services</h1>
                  <p className="hero-subtitle">Your journey, our commitment</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <button className="carousel-button prev" onClick={goToPrevious} aria-label="Previous slide">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <button className="carousel-button next" onClick={goToNext} aria-label="Next slide">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        
        <div className="carousel-indicators">
          {heroImages.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentIndex ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;

