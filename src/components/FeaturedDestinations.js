import React from 'react';
import { FaStar, FaMapMarkerAlt, FaClock, FaDollarSign } from 'react-icons/fa';
import './FeaturedDestinations.css';

const destinations = [
  {
    id: 1,
    name: 'Bali, Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800',
    rating: 4.9,
    reviews: 234,
    duration: '7 Days',
    price: 1299,
    location: 'Southeast Asia'
  },
  {
    id: 2,
    name: 'Paris, France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800',
    rating: 4.8,
    reviews: 456,
    duration: '5 Days',
    price: 1599,
    location: 'Europe'
  },
  {
    id: 3,
    name: 'Tokyo, Japan',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',
    rating: 4.9,
    reviews: 321,
    duration: '6 Days',
    price: 1899,
    location: 'East Asia'
  },
  {
    id: 4,
    name: 'Santorini, Greece',
    image: 'https://images.unsplash.com/photo-1613395877344-13d4c79e4df1?w=800',
    rating: 4.7,
    reviews: 189,
    duration: '5 Days',
    price: 1399,
    location: 'Europe'
  },
  {
    id: 5,
    name: 'Maldives',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800',
    rating: 5.0,
    reviews: 567,
    duration: '6 Days',
    price: 2499,
    location: 'South Asia'
  },
  {
    id: 6,
    name: 'New York, USA',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800',
    rating: 4.8,
    reviews: 890,
    duration: '4 Days',
    price: 1199,
    location: 'North America'
  }
];

const FeaturedDestinations = () => {
  return (
    <section id="destinations" className="featured-destinations">
      <div className="container">
        <div className="section-header">
          <h2>Featured Destinations</h2>
          <p>Explore our handpicked destinations for unforgettable experiences</p>
        </div>

        <div className="destinations-grid">
          {destinations.map((destination) => (
            <div key={destination.id} className="destination-card">
              <div className="destination-image">
                <img src={destination.image} alt={destination.name} />
                <div className="destination-badge">
                  <FaStar className="star-icon" />
                  <span>{destination.rating}</span>
                </div>
              </div>

              <div className="destination-content">
                <div className="destination-location">
                  <FaMapMarkerAlt className="location-icon" />
                  <span>{destination.location}</span>
                </div>

                <h3>{destination.name}</h3>

                <div className="destination-details">
                  <div className="detail-item">
                    <FaClock className="detail-icon" />
                    <span>{destination.duration}</span>
                  </div>
                  <div className="detail-item">
                    <FaDollarSign className="detail-icon" />
                    <span>${destination.price}</span>
                  </div>
                </div>

                <div className="destination-footer">
                  <span className="reviews">{destination.reviews} reviews</span>
                  <button className="book-button">Book Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedDestinations;
