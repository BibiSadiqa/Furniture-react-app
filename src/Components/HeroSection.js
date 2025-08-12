import React from 'react';
import './HeroSection.css';
import sofaImg from '../assets/Sofa.png';
import { Link } from 'react-router-dom';
import { FaSearch, FaShoppingCart, FaBars } from 'react-icons/fa';



const HeroSection = () => {
  return (
    <section className="hero-section" style={{ backgroundImage: `url(${sofaImg})` }}>
      <div className="nav-bar">
        <h1 className="logo">soudemy</h1>
        <nav>
          <ul className="nav-links">
           <li><Link to="/">Home</Link></li>
        <li><Link to="/shop">Shop</Link></li>
            <li><a href="/">About us</a></li>
            <li><a href="/">Blog</a></li>
          </ul>
        </nav>
        <div className="nav-icons">
      <FaSearch className="icon" />
      <FaShoppingCart className="icon" />
      <FaBars className="icon" />
    </div>
      </div>

      <div className="hero-content">
        

        <div className="text-box">
          <h2>ALL FOR YOUR HOME</h2>
          <p>
            where style meets comfort. Explore our handpicked collection of modern, timeless furniture designed to transform your space into a true home. Whether you’re furnishing a cozy apartment or a spacious home, we have something special just for you.
          </p>
          <a href="/" className="btn-view">View more →</a>
        </div>

       
      </div>
    </section>
  );
};

export default HeroSection;
