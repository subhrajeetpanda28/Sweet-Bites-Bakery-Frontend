import React from "react";
import { useParams, Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import "../styles/Products.css";

// Import product data from separate files
import cakes from "../data/cakes";
import pastries from "../data/pastries";
import cookies from "../data/cookies";
import breads from "../data/breads";
import drycakes from "../data/drycakes";
import cupcakes from "../data/cupcakes";
import biscuits from "../data/biscuits";

// Map categories to their data arrays
const categoryData = {
  cakes,
  pastries,
  cookies,
  breads,
  drycakes,
  cupcakes,
  biscuits,
};

const ProductsPage = () => {
  const { category } = useParams();

  // If category param exists, get products from that category, else get all products combined
  const products = category
    ? categoryData[category.toLowerCase()] || []
    : Object.values(categoryData).flat();

  return (
    <section className="products-section">
      <h2 className="section-title">
        {category
          ? `${category.charAt(0).toUpperCase() + category.slice(1)} Products`
          : "All Products"}
      </h2>

      {category && (
        <div className="view-all-wrapper">
          <Link to="/products" className="view-all-btn">
            View All Products
          </Link>
        </div>
      )}

      <div className="products-grid">
        {products.length > 0 ? (
          products.map(({ id, name, price, image }) => (
            <ProductCard key={id} name={name} price={price} image={image} />
          ))
        ) : (
          <p style={{ textAlign: "center", width: "100%" }}>
            No products found in this category.
          </p>
        )}
      </div>
    </section>
  );
};

export default ProductsPage;
