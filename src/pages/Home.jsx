// pages/Home.jsx
import React from 'react';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import FeaturedProducts from './FeaturedProducts';
import ProductCategories from './ProductCategories';

const Home = () => {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <FeaturedProducts />
      <ProductCategories />
    </>
  );
};

export default Home;
