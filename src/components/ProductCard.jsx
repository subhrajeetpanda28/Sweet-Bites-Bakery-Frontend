import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

const ProductCard = ({ id, name, price, image }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={image} alt={name} />
      </div>
      <div className="product-info">
        <h3>{name}</h3>
        <p className="product-price">₹{price}</p>
        <button
          className="add-to-cart-btn"
          onClick={() => addToCart({ id, name, price, image })}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
