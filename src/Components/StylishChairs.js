import React from 'react';
import './StylishChairs.css';
import chairImage from '../assets/Chair.png'; // Update path as needed

const StylishChairs = () => {
  return (
    <div className="stylish-container">
      <div className="stylish-text">
        <h2>STYLISH CHAIRS</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Consequat
          dolor odio odio malesuada at condimentum adipiscing iaculis semper.
        </p>
        <button className="view-more">
          View more <span>&rarr;</span>
        </button>
      </div>
      <div className="stylish-image">
        <img src={chairImage} alt="Stylish Chair" />
      </div>
    </div>
  );
};

export default StylishChairs;
