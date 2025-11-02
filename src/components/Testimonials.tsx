import { useState, useEffect } from 'react';
import './Testimonials.css';

interface Testimonial {
  id: number;
  name: string;
  rating: number;
  review: string;
}

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Winson Lobo',
      rating: 5,
      review: 'I have used Plus Cabs exclusively on my trips to bangalore. The professionalism and quality of service is impeccable The drivers are nice and well knowledgeable of the roads and above all very accomodating. Highly recommend using their services.I have them on speed dial on my phone.'
    },
    {
      id: 2,
      name: 'Farhana sheikh',
      rating: 5,
      review: 'Best cab service was provided from the moment I called to enquire to the booking the service was so promising. Very polite and humble people. Also the cab was before time still they did not disturb till the exact time was specified. Very professional.I will recommend ppl to take Plus cabs as they do amazing service and Dont have to have any second thought about last minute mess up as they are very very promising. Also cab driver was so professional.'
    },
    {
      id: 3,
      name: 'Prakhar',
      rating: 5,
      review: 'Ever since I came to know about them, I have never booked any other cab service (including Uber, Ola or Blusmart). The cabs are in pristine condition, amazing drivers and most importantly, always available for airport rides. Moreover, they are around the same price (mostly less) than rush hour Uber/Ola prices wherein I have had to wait almost an hour for cabs late at night. Just go with it.'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isPaused) {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
      }
    }, 5000); // Auto-scroll every 5 seconds

    return () => clearInterval(interval);
  }, [testimonials.length, isPaused]);

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index);
  };

  const handleMouseEnter = () => {
    setIsPaused(true);
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
  };

  return (
    <section className="testimonials-section">
      <div className="testimonials-container">
        <h2 className="testimonials-title">Happy Customers</h2>
        <div className="testimonials-divider"></div>
        
        <div 
          className="testimonials-carousel"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div 
            className="testimonials-track"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="testimonial-header">
                  <div className="profile-avatar">
                    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="50" cy="40" r="18" fill="#3b82f6"/>
                      <path d="M25 85C25 70 35 60 50 60C65 60 75 70 75 85" fill="#3b82f6"/>
                    </svg>
                  </div>
                  <div className="testimonial-info">
                    <h3 className="customer-name">{testimonial.name}</h3>
                    <div className="star-rating">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="star">★</span>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="testimonial-text">{testimonial.review}</p>
              </div>
            ))}
          </div>
        </div>

        <div 
          className="testimonials-pagination"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`pagination-dot ${currentIndex === index ? 'active' : ''}`}
              onClick={() => goToTestimonial(index)}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

