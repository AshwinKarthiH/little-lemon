// src/App.js
import React, { useState } from 'react';
import './index.css';
import Navigation from './components/Navigation';
import Footer from './components/Footer';

// Import pages
import HomePage from './pages/Homepage';
import AboutPage from './pages/AboutPage';

import MenuPage from './pages/MenuPage';
import BookingPage from './pages/BookingPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage setCurrentPage={setCurrentPage} />;
      case 'about':
        return <AboutPage />;
      case 'menu':
        return <MenuPage />;
      case 'booking':
        return <BookingPage />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="app-wrapper">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main>
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}
