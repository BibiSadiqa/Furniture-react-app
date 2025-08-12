import React, { useState } from 'react';
import './ShopPage.css';
import Pagination from './Pagination';


import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import   products  from '../data/products';



import { FaSearch, FaShoppingCart, FaBars } from 'react-icons/fa';

;

const ShopPage = () => {
  const itemsPerPage = 6;
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);

  const handleCategoryChange = (e) => {
    const value = e.target.value;
    setSelectedCategories((prev) =>
      prev.includes(value) ? prev.filter((c) => c !== value) : [...prev, value]
    );
    setCurrentPage(1);
  };

  const handleColorChange = (e) => {
    const value = e.target.value;
    setSelectedColors((prev) =>
      prev.includes(value) ? prev.filter((c) => c !== value) : [...prev, value]
    );
    setCurrentPage(1);
  };

  const filteredProducts = products.filter((p) => {
    const categoryMatch =
      selectedCategories.length === 0 || selectedCategories.includes(p.category);
    const colorMatch =
      selectedColors.length === 0 || selectedColors.includes(p.color);
    return categoryMatch && colorMatch;
  });

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentItems = filteredProducts.slice(indexOfFirst, indexOfLast);

  return (
    <div className="shop-wrapper">
      <div className="navbar">
        <h2 className="logo">soudemy</h2>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li className="active">Shop</li>
          <li>About us</li>
          <li>Blog</li>
        </ul>
        <div className="nav-icons">
          <FaSearch className="icon" />
          <FaShoppingCart className="icon" />
          <FaBars className="icon" />
        </div>
      </div>

      <div className="shop-content">
        <div className="sidebar">
          
          <h4>CATEGORIES</h4>
          <div className="category-filters">
            {['Sofas',  'Lamps', 'Tables'].map((cat) => (
              <label key={cat} style={{ display: 'block', marginBottom: '8px' }}>
                <input
                  type="checkbox"
                  value={cat}
                  checked={selectedCategories.includes(cat)}
                  onChange={handleCategoryChange}
                />{' '}
                {cat}
              </label>
            ))}
          </div>

          <h4>COLOR</h4>
          <div className="color-filters">
            {['Red', 'Mehroon', 'Brown', 'Blue', 'Cream', 'White','yellow','grey','DarkGreen'].map((color) => (
              <label key={color} style={{ display: 'block', marginBottom: '8px' }}>
                <input
                  type="checkbox"
                  value={color}
                  checked={selectedColors.includes(color)}
                  onChange={handleColorChange}
                />{' '}
                {color}
              </label>
            ))}
          </div>
        </div>

        <div className="products-area">
          <div className="top-row">
  <div className="section-title">
    <span className="light">ALL</span>
    <span className="bold">COLLECTIONS</span>
    <span className="line"></span>
  </div>
  <select className="sort-dropdown">
    <option>Sort by popularity</option>
  </select>
</div>

          <div className="product-grid">
            {currentItems.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>
      <footer className="footer-container">
      <div className="footer-column">
        <h2>Soudemy</h2>
        <h4>About Us</h4>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tellus vitae
          congue id ipsum sed neque et dui accumsan. Nibh semper magna facilisi
          ridiculus luctus amet. Aliquam
        </p>
      </div>

      <div className="footer-column">
        <h4>Useful</h4>
        <ul>
          <li>Download product</li>
          <li>Download product</li>
          <li>Download product</li>
          <li>Download product</li>
          <li>Download product</li>
        </ul>
      </div>

      <div className="footer-column">
        <h4>Download</h4>
        <ul>
          <li>instgram</li>
          <li>facebook</li>
          <li>Twitter</li>
          <li>printeress</li>
          <li>youtube</li>
        </ul>
      </div>

      <div className="footer-column">
        <h4>Call Center</h4>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Tellus vitae
        </p>
        <p>soroushnorozyui@gmail.com</p>
        <p>+1 333 555</p>
      </div>
    </footer>
    </div>
  );
};

export default ShopPage;
