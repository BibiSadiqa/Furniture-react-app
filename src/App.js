import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HeroSection from './Components/HeroSection';
import ProductHighlights from './Components/ProductHighlights';
import StylishChairs from './Components/StylishChairs';
import TableSection from './Components/TableSection';
import Stylishlamp from './Components/Stylishlamp';
import Infosection from './Components/Infosection';
import OfficeCards from './Components/OfficeCards';
import TestimonialAndFooter from './Components/TestimonialAndFooter';
import Footer from './Components/Footer';
import ShopPage from './Components/ShopPage';
import Addtocart from './Components/Addtocart';
//import Navbar from './Components/Navbar';

function HomePage() {
  return (
    <>
      <HeroSection />
      <ProductHighlights />
      <StylishChairs />
      <TableSection />
      <Stylishlamp />
      <Infosection />
      <OfficeCards />
      <TestimonialAndFooter />
      <Footer />
      
    </>
  );
}

function App() {
  return (
    <Router>
      
      <Routes>
        
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/" element={<ShopPage />} />
        <Route path="/product/:id" element={<Addtocart />} />
      </Routes>
    </Router>
  );
}

export default App;
