import React from 'react';
import './ProductHighlights.css';
import potImage from '../assets/Pot.png';
import lampImage from '../assets/Lamp.png';
import chaireImage from '../assets/Chaire.png';

const ProductHighlights = () => {
  const products = [
    { id: 1, label: 'Sale', name: 'Pot', price: '$223.00', image: potImage },
    { id: 2, label: 'New', name: 'Lamp', price: '$223.00', image: lampImage },
    { id: 3, label: 'Sold', name: 'Chaire', price: '$223.00', image: chaireImage },
  ];

  return (
    <section className="product-section">
      <h2 className="section-title">PRODUCTS OF THE WEEK</h2>
      <p className="section-description">
        Discover our exclusive range of furniture products handpicked for this week.
      </p>

      <div className="product-grid">
  {products.map((product) => (
    <div key={product.id} className="product-item">
      <span className="product-label">{product.label}</span>
      <img src={product.image} alt={product.name} className="product-image" />
      <h4 className="product-name">{product.name}</h4>
      <p className="product-price">{product.price}</p>
      <button className="order-button">Order Now</button>
    </div>
  

        ))}
      </div>
    </section>
  );
};

export default ProductHighlights;
