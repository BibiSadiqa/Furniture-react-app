import React from 'react';
import './StylishChairs.css';
import lampImage from '../assets/Lamp2.png'; // Update path as needed

const Stylishlamp = () => {
  return (
    <div className="stylish-container">
      <div className="stylish-text">
        <h2>STYLISH LAMP</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Consequat
          dolor odio odio malesuada at condimentum adipiscing iaculis semper.
        </p>
        <button className="view-more">
          View more <span>&rarr;</span>
        </button>
      </div>
      <div className="stylish-image">
        <img src={lampImage} alt="Stylish Chair" />
      </div>
    </div>
  );
};

export default Stylishlamp;
