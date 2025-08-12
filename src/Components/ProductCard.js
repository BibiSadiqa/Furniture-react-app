import React from 'react';
import './ProductCard.css';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.title} className="clickable-image" />
      </Link>
      <h6>{product.title}</h6>
      <p className="price">${product.price.toFixed(2)}</p>
    </div>
  );
};


export default ProductCard;
