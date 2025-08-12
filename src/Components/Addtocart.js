import React from 'react';
import './Addtocart.css';
import { FaSearch, FaShoppingCart, FaBars } from 'react-icons/fa';
import { Link, useParams } from 'react-router-dom';
import products from '../data/products';

const Addtocart = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));

  if (!product) return <p>Product not found</p>;

  return (
    <div className="shop-wrapper">
      <div className="navbar">
        <h2 className="logo">soudemy</h2>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li className="active"><Link to="/shop">Shop</Link></li>
          <li>About us</li>
          <li>Blog</li>
        </ul>
        <div className="nav-icons">
          <FaSearch className="icon" />
          <FaShoppingCart className="icon" />
          <FaBars className="icon" />
        </div>
      </div>

    <div className="product-details">
      <img src={product.image} alt={product.title} className="product-image" />
      <div className="product-info">
        <h2 className="product-title">{product.title}</h2>
        <div className="product-rating">⭐⭐⭐⭐⭐ <span>(122)</span></div>
        <div className="product-price">PKR {product.price}</div>
        <p className="product-description">{product.Description}</p>

        <div className="size-label">Select Size</div>
        <div className="size-options">
          {[5, 6, 7, 8, 9, 10, 11, 12].map(size => (
            <button key={size} className="size-btn">{size}</button>
          ))}
        </div>

        <button className="add-to-cart-btn">ADD TO CART</button>

        <div className="product-footer">
          <p>100% Original Product.<br></br>
          Cash on Delivery available on this product.<br>
          </br>
          Easy return and exchange policy within 7 days.
          </p>
        </div>
      </div>
    </div>

      <footer className="footer-container">
        <div className="footer-column">
          <h2>Soudemy</h2>
          <h4>About Us</h4>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tellus vitae
            congue id ipsum sed neque et dui accumsan.
          </p>
        </div>

        <div className="footer-column">
          <h4>Useful</h4>
          <ul>
            <li>Download product</li>
            <li>Download product</li>
            <li>Download product</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Download</h4>
          <ul>
            <li>Instagram</li>
            <li>Facebook</li>
            <li>Twitter</li>
            <li>Pinterest</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Call Center</h4>
          <p>soroushnorozyui@gmail.com</p>
          <p>+1 333 555</p>
        </div>
      </footer>
    </div>
  );
};

export default Addtocart;
