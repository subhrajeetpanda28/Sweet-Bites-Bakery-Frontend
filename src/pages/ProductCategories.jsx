import React from 'react';
import '../styles/ProductCategories.css';
import { Link } from 'react-router-dom';

const categories = [
  { name: 'Cakes', image: "/assets/gallery/cakes/6.jpg" },
  { name: 'Pastries', image: "/assets/gallery/pastries/2.jpg" },
  { name: 'Cookies', image: "/assets/gallery/cookies/10.jpeg" },
  { name: 'Breads', image: "/assets/gallery/breads/7.jpg" },
  { name: 'Dry Cakes', image: "/assets/gallery/dry_cakes/1.webp" },
  { name: 'Cup Cakes', image: "/assets/gallery/cup_cakes/4.jpg" },
  { name: 'Biscuits', image: "/assets/gallery/biscuits/2.jpg" },
];

const ProductCategories = () => {
  return (
    <section className="category-section">
      <div className="container">
        <h2 className="section-title">Shop by Category</h2>
        <div className="category-grid">
          {categories.map((cat, index) => {
            const categoryUrl = cat.name.toLowerCase().replace(/\s+/g, '');
            return (
              <Link
                to={`/products/${categoryUrl}`}
                key={index}
                className="category-card"
                title={`View products in ${cat.name}`}
                aria-label={`View products in ${cat.name}`}
              >
                <div className="image-wrapper">
                  <img src={cat.image} loading="lazy" alt={cat.name} />
                </div>
                <h4>{cat.name}</h4>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProductCategories;
