import React, { useContext } from 'react';
import '../styles/FeaturedProducts.css';
import { CartContext } from '../context/CartContext';

const featuredItems = [
  { id: 1, name: 'Blue Vanila Cake', price: 399, image: "/assets/gallery/breads/1.jpg", tag: 'Best Seller' },
  { id: 2, name: 'Red-Velvet Cake', price: 499, image: "/assets/gallery/breads/2.jpg", tag: 'New' },
  { id: 3, name: 'Breads', price: 119, image: "/assets/gallery/breads/7.jpg", tag: 'Hot' },
  { id: 4, name: 'Fruit Cake', price: 499, image: "/assets/gallery/breads/5.jpg", tag: 'Limited' },
  { id: 5, name: 'Fruit Pastries', price: 139, image: "/assets/gallery/cup_cakes/4.jpg", tag: 'Limited' },
  { id: 6, name: 'Chocolate-Dry Cakes', price: 349, image: "/assets/gallery/dry_cakes/1.webp", tag: 'Limited' },
  { id: 7, name: 'Chocolate Pastries', price: 99, image: "/assets/gallery/pastries/8.jpg", tag: 'Limited' },
  { id: 8, name: 'Flavoured Biscuits', price: 249, image: "/assets/gallery/biscuits/2.jpg", tag: 'Limited' },
];

const getTagClass = (tag) => {
  switch (tag.toLowerCase()) {
    case 'best seller': return 'tag-blue';
    case 'new': return 'tag-green';
    case 'hot': return 'tag-orange';
    case 'limited': return 'tag-red';
    default: return 'tag-blue';
  }
};

const FeaturedProducts = () => {
  const { addToCart } = useContext(CartContext);

  return (
    <section className="featured-section">
      <div className="container">
        <h2 className="section-title">Featured Products</h2>
        <div className="featured-grid">
          {featuredItems.map((item) => (
            <div className="product-card" key={item.id}>
              <div className="product-card-inner">
                <div className="product-image">
                  <img src={item.image} loading="lazy" alt={item.name} />
                  <span className={`product-tag ${getTagClass(item.tag)}`}> {item.tag} </span>
                </div>
                <div className="product-info">
                  <h4>{item.name}</h4>
                  <p className="product-price">&#8377; {item.price}</p>
                  <button
                    className="add-btn"
                    aria-label={`Add ${item.name} to cart`}
                    onClick={() => addToCart(item)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
