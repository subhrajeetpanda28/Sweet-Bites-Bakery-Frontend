import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/AboutSection.css';

const AboutSection = () => {
  const navigate = useNavigate();

  const handleLearnMore = () => {
    navigate('/gallery');
  };

  return (
    <section className="about-section">
      <div className="about-container">
        <div className="about-image fade-in-left">
          <img src="/assets/about-bakery.png" loading="lazy" alt="Our Bakery" />
        </div>
        <div className="about-content fade-in-right">
          <h2>About Sweet Bites Bakery</h2>
          <p>
            At Sweet Bites Bakery, we believe in spreading happiness one bite at a time. 
            Our passion for baking started from a small kitchen and has grown into a local favorite.
            Every item we create is made with love, fresh ingredients, and a whole lot of care.
          </p>
          <p>
            From classic breads and decadent cakes to modern treats and festive specials, 
            we strive to bring you the finest flavors and memories that last.
          </p>
          <button className="about-btn" onClick={handleLearnMore}>See Products</button>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
