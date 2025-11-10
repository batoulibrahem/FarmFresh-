import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Products from './components/Products';
import About from './components/About';
import HowItWorks from './components/HowItWorks';
import Testimonial from './components/Testimonial';
import Footer from './components/Footer';

import Recipes from './components/Recipes';
import Subscription from'./components/Subscription'
function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <Features />
            <Products />
            <About/>
            <HowItWorks />
            <Testimonial />
            <Footer />
          </>
        } />
        <Route path="/About" element={<About />} />
         <Route path="/contact" element={<Footer />} />
          <Route path="/menu" element={<Products />} />
        <Route path="/recipes" element={<Recipes />} />
         <Route path="/Subscription" element={<Subscription />} />
      </Routes>
    </Router>
  );
}

export default App;
