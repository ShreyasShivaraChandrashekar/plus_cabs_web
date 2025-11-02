import { useState } from 'react';
import './ContactUs.css';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form fields
    if (!formData.name || !formData.phone || !formData.email || !formData.message) {
      return;
    }

    const phoneNumber = '917349519354';
    const message = `Hello! I would like to get in touch with Plus Cabs.\n\n*Contact Details:*\n👤 Name: ${formData.name}\n📱 Phone: ${formData.phone}\n📧 Email: ${formData.email}\n\n*Message:*\n${formData.message}\n\nPlease get back to me at your earliest convenience.`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    // Open WhatsApp with pre-filled message
    window.open(whatsappUrl, '_blank');
    
    // Reset form after submission
    setFormData({
      name: '',
      phone: '',
      email: '',
      message: ''
    });
  };

  const airportRoutes = [
    'Airport Cab/Taxi from Koramangala to Bangalore Airport',
    'Airport Cab/Taxi from MG Road to Bangalore Airport',
    'Airport Cab/Taxi from Bellanduru to Bangalore Airport',
    'Airport Cab/Taxi from Sarjapura to Bangalore Airport',
    'Airport Cab/Taxi from BTM Layout to Bangalore Airport',
    'Airport Cab/Taxi from Silk Board to Bangalore Airport',
    'Airport Cab/Taxi from HSR Layout to Bangalore Airport',
    'Airport Cab/Taxi from Electronic City to Bangalore Airport',
    'Airport Cab/Taxi from Whitefield to Bangalore Airport',
    'Airport Cab/Taxi from Marathahalli to Bangalore Airport',
    'Airport Cab/Taxi from Indiranagar to Bangalore Airport',
    'Airport Cab/Taxi from Jayanagar to Bangalore Airport',
    'Airport Cab/Taxi from Banashankari to Bangalore Airport',
    'Airport Cab/Taxi from Malleshwaram to Bangalore Airport',
    'Airport Cab/Taxi from Rajajinagar to Bangalore Airport',
    'Airport Cab/Taxi from Basavanagudi to Bangalore Airport',
    'Airport Cab/Taxi from Yeshwanthpur to Bangalore Airport',
    'Airport Cab/Taxi from Hebbal to Bangalore Airport',
    'Airport Cab/Taxi from Yelahanka to Bangalore Airport',
    'Airport Cab/Taxi from KR Puram to Bangalore Airport',
    'Airport Cab/Taxi from Mahadevapura to Bangalore Airport',
    'Airport Cab/Taxi from Domlur to Bangalore Airport',
    'Airport Cab/Taxi from Ulsoor to Bangalore Airport',
    'Airport Cab/Taxi from Frazer Town to Bangalore Airport',
    'Airport Cab/Taxi from Shivajinagar to Bangalore Airport',
    'Airport Cab/Taxi from Kammanahalli to Bangalore Airport',
    'Airport Cab/Taxi from Banaswadi to Bangalore Airport',
    'Airport Cab/Taxi from CV Raman Nagar to Bangalore Airport',
    'Airport Cab/Taxi from Nagawara to Bangalore Airport',
    'Airport Cab/Taxi from Hennur to Bangalore Airport'
  ];

  return (
    <section className="contact-us-section">
      <div className="contact-us-container">
        <h2 className="contact-us-title">Contact Us</h2>
        <div className="contact-us-divider"></div>

        <div className="contact-form-wrapper">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="Enter your name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="Enter your phone number"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="Enter your email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                className="form-textarea"
                rows={5}
                placeholder="Enter your message"
              />
            </div>

            <button type="submit" className="submit-button">
              Submit
            </button>
          </form>
        </div>

        <div className="airport-routes-section">
          <h3 className="airport-routes-title">
            Premium Airport Transfer Services Across Bangalore
          </h3>
          <p className="airport-routes-subtitle">
            Our comprehensive network covers all major locations throughout the city. Explore our popular routes below:
          </p>
          <div className="airport-routes-grid">
            {airportRoutes.map((route, index) => (
              <div key={index} className="route-item">
                {route}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;

