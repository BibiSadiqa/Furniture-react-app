import React from 'react';
import './Infosection.css';

const Infosection = () => {
  return (
    <div className="info-section">
      {/* Top Banner Section */}
      <div className="banner">
        <p>
          order now for an <strong>express delivery in 24h</strong> !
        </p>
        <button className="banner-btn">View more →</button>
      </div>

      {/* Features Section */}
      <div className="features">
        <div className="feature">
          <span className="icon">🕒</span>
          <h4>Shop online</h4>
          <p>Discover the easiest way to shop from home with our seamless online store experience.</p>
        </div>
        <div className="feature">
          <span className="icon">👜</span>
          <h4>Free shipping</h4>
          <p>Enjoy free shipping on all orders with no minimum purchase required.</p>
        </div>
        <div className="feature">
          <span className="icon">💳</span>
          <h4>Return policy</h4>
          <p> Not satisfied? Our hassle-free 7-day return policy has you covered.</p>
        </div>
        <div className="feature">
          <span className="icon">💲</span>
          <h4>PAYMENT</h4>
          <p>Pay securely with multiple options including credit card, PayPal, and more.</p>
        </div>
      </div>
    </div>
  );
};

export default Infosection;
