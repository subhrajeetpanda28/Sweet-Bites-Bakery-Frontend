import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/HeroSection.css';

const HeroSection = () => {
  const navigate = useNavigate();

  const handleShopNow = () => {
    navigate('/category');
  };
  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1 className="hero-title">Fresh & Delicious Treats Delivered to You</h1>
        <p className="hero-subtitle">
          Discover our handcrafted bakery delights made with love every day.
        </p>
        <button className="hero-btn" onClick={handleShopNow}>Shop Now</button>

        <div className="hero-features">
          <div className="feature-item">
            <span role="img" aria-label="fresh">🍞</span>
            <p>Fresh Ingredients</p>
          </div>
          <div className="feature-item">
            <span role="img" aria-label="handmade">👐</span>
            <p>Handmade</p>
          </div>
          <div className="feature-item">
            <span role="img" aria-label="delivery">🚚</span>
            <p>Fast Delivery</p>
          </div>
        </div>
      </div>

      <div className="hero-image-container">
        <img src="/assets/hero.png" alt="Sweet Bites Bakery" loading="lazy" className="hero-image" />
        <div className="scroll-down-indicator">
          <span className="arrow">&#x2193;</span>
          <p>Scroll Down</p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
