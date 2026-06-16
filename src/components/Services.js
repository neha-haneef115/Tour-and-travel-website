import React from 'react';
import { FaPlane, FaHotel, FaCar, FaUmbrellaBeach, FaCamera, FaHeadset } from 'react-icons/fa';
import './Services.css';

const services = [
  {
    id: 1,
    icon: <FaPlane />,
    title: 'Flight Booking',
    description: 'Book flights to any destination worldwide with the best prices and flexible schedules.'
  },
  {
    id: 2,
    icon: <FaHotel />,
    title: 'Hotel Reservations',
    description: 'Find and book the perfect accommodation from luxury hotels to cozy boutique stays.'
  },
  {
    id: 3,
    icon: <FaCar />,
    title: 'Car Rentals',
    description: 'Explore your destination at your own pace with our wide range of rental vehicles.'
  },
  {
    id: 4,
    icon: <FaUmbrellaBeach />,
    title: 'Beach Resorts',
    description: 'Relax at stunning beach resorts with exclusive access to pristine shores.'
  },
  {
    id: 5,
    icon: <FaCamera />,
    title: 'Tour Packages',
    description: 'Choose from our curated tour packages designed for every type of traveler.'
  },
  {
    id: 6,
    icon: <FaHeadset />,
    title: '24/7 Support',
    description: 'Our dedicated support team is available around the clock to assist you.'
  }
];

const Services = () => {
  return (
    <section id="services" className="services">
      <div className="container">
        <div className="section-header">
          <h2>Our Services</h2>
          <p>We provide comprehensive travel services to make your journey seamless and memorable</p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">
                {service.icon}
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
