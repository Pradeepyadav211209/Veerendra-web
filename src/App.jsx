import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Owner from './components/Owner';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Booking from './components/Booking';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [isAdmin, setIsAdmin] = useState(false);

  return (
    <div className="app">
      <Navbar isAdmin={isAdmin} setIsAdmin={setIsAdmin} />
      <main>
        <Hero />
        <Services />
        <About />
        <Owner />
        <Gallery isAdmin={isAdmin} />
        <Booking />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
