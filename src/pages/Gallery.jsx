import React from "react";
import "../styles/Gallery.css";

import cakes from "../data/cakes";
import pastries from "../data/pastries";
import cookies from "../data/cookies";
import breads from "../data/breads";
import drycakes from "../data/drycakes";
import cupcakes from "../data/cupcakes";
import biscuits from "../data/biscuits";

const Gallery = () => {
  // Merge all category arrays into one array
  const allItems = [
    ...cakes,
    ...pastries,
    ...cookies,
    ...breads,
    ...drycakes,
    ...cupcakes,
    ...biscuits,
  ];

  return (
    <section className="gallery-section">
      <h2 className="gallery-title">Our Delicious Creations</h2>
      <div className="gallery-grid">
        {allItems.map((item, index) => (
          <div key={index} className="gallery-card">
            <img src={item.image} loading="lazy" alt={item.name} />
            <h4>{item.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
