import React, { useState } from 'react';
import { FaSearch, FaCalendarAlt, FaUser, FaMapMarkerAlt } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const [searchData, setSearchData] = useState({
    destination: '',
    checkIn: '',
    checkOut: '',
    guests: '1'
  });

  const handleSearch = (e) => {
    e.preventDefault();
    console.log('Search Data:', searchData);
    alert('Searching for: ' + JSON.stringify(searchData, null, 2));
  };

  const handleChange = (e) => {
    setSearchData({
      ...searchData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="home" className="hero">
      <div className="hero-background"></div>
      <div className="hero-content">
        <div className="hero-text">
          <h1>Explore The World With Us</h1>
          <p>Discover amazing places at exclusive deals. Start your adventure today and create unforgettable memories.</p>
        </div>

        <form className="search-form" onSubmit={handleSearch}>
          <div className="search-input-group">
            <div className="input-wrapper">
              <FaMapMarkerAlt className="input-icon" />
              <input
                type="text"
                name="destination"
                placeholder="Where to?"
                value={searchData.destination}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-wrapper">
              <FaCalendarAlt className="input-icon" />
              <input
                type="date"
                name="checkIn"
                value={searchData.checkIn}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-wrapper">
              <FaCalendarAlt className="input-icon" />
              <input
                type="date"
                name="checkOut"
                value={searchData.checkOut}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-wrapper">
              <FaUser className="input-icon" />
              <select
                name="guests"
                value={searchData.guests}
                onChange={handleChange}
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5">5+ Guests</option>
              </select>
            </div>

            <button type="submit" className="search-button">
              <FaSearch />
              <span>Search</span>
            </button>
          </div>
        </form>

        <div className="hero-stats">
          <div className="stat-item">
            <h3>500+</h3>
            <p>Destinations</p>
          </div>
          <div className="stat-item">
            <h3>10K+</h3>
            <p>Happy Travelers</p>
          </div>
          <div className="stat-item">
            <h3>100+</h3>
            <p>Travel Guides</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
