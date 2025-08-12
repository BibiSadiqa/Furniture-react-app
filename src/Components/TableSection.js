import React from 'react';
import './TableSection.css';
import tableImage from '../assets/Table.png'; // Update path if needed

const TableSection = () => {
  return (
    <div className="table-section">
      <div className="image-container">
        <img src={tableImage} alt="Table" className="table-image" />
      </div>
      <div className="text-container">
        <h2 className="title">TABLE</h2>
        <p className="description">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Consequat
          dolor odio odio malesuada at condimentum adipiscing iaculis semper.
        </p>
        <button className="view-button">
          View more <span className="arrow">→</span>
        </button>
      </div>
    </div>
  );
};

export default TableSection;
