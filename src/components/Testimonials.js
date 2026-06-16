import React from 'react';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
    rating: 5,
    review: 'An incredible experience! The tour was well-organized and the destinations were breathtaking. Highly recommend for anyone looking to explore new places.',
    location: 'New York, USA'
  },
  {
    id: 2,
    name: 'Michael Chen',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    rating: 5,
    review: 'Best travel agency I have ever used. The team was professional, responsive, and made our honeymoon absolutely perfect. Will definitely book again!',
    location: 'San Francisco, USA'
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200',
    rating: 4,
    review: 'Amazing service from start to finish. The itinerary was perfectly balanced between adventure and relaxation. A truly memorable trip.',
    location: 'London, UK'
  },
  {
    id: 4,
    name: 'David Kim',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
    rating: 5,
    review: 'The attention to detail was impressive. Every aspect of our trip was carefully planned. exceeded all my expectations!',
    location: 'Sydney, Australia'
  }
];

const Testimonials = () => {
  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <FaStar
        key={index}
        className={`star ${index < rating ? 'filled' : 'empty'}`}
      />
    ));
  };

  return (
    <section id="testimonials" className="testimonials">
      <div className="container">
        <div className="section-header">
          <h2>What Our Travelers Say</h2>
          <p>Real experiences from real travelers who explored the world with us</p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="quote-icon">
                <FaQuoteLeft />
              </div>

              <div className="testimonial-rating">
                {renderStars(testimonial.rating)}
              </div>

              <p className="testimonial-review">"{testimonial.review}"</p>

              <div className="testimonial-author">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="author-image"
                />
                <div className="author-info">
                  <h4>{testimonial.name}</h4>
                  <span>{testimonial.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
