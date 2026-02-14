import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Catalogue from './components/Catalogue';
import Pricing from './components/Pricing';
import Portfolio from './components/Portfolio';
import Methodology from './components/Methodology';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import { ThemeProvider } from './context/ThemeContext';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="relative overflow-x-hidden font-display antialiased">
        <CustomCursor />
        <Navbar />
        <main>
          <Hero />
          <Catalogue />
          <Pricing />
          <Portfolio />
          <Methodology />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default App;