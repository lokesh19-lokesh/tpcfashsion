import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-bg-text">NEW YEAR</div>
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            NEW YEAR SALE - <span className="highlight">20% OFF</span>
          </h1>
          <p className="hero-subtitle">
            N O W &nbsp; L I V E
          </p>
          <button className="btn btn-outline-light">EXPLORE NOW</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
