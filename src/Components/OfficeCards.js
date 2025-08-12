import React from 'react';
import './OfficeCards.css';
import office1 from '../assets/office1.jpg';
import office2 from '../assets/office2.jpg';

const OfficeCards = () => {
  return (
    <div className="office-wrapper">
      <div className="office-images">
        <div className="image-section active">
          <img src={office1} alt="Office Natural" />
          <p className="date">29 sep,2022 / by soroush norozay</p>
          <h3>Your office should have only
            <br></br> natural materials</h3>
          <a href="#">read more</a>
        </div>
        <div className="image-section">
          <img src={office2} alt="Modern Kitchen" />
          <p className="date">29 sep,2022 / by soroush norozay</p>
          <h3>Your office should have only 
            <br></br>natural materials</h3>
          <a href="#">read more</a>
        </div>
      </div>

      
    </div>
  );
};

export default OfficeCards;
