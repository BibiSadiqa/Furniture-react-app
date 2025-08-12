import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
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
  );
};

export default Footer;
