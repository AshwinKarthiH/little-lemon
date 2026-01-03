// src/components/Nav.js
import React from 'react';
import logo from '../logos/headerlogo.png';

function Navigation({ currentPage, setCurrentPage }) {
  return (
    <nav className="navbar">
      <div className="container nav-content">
        <div className="nav-logo">
          <img src={logo} alt="Little Lemon Logo" className="nav-logo-image" />
        </div>
        <div className="nav-links">
          <button
            onClick={() => setCurrentPage('home')}
            className={currentPage === 'home' ? 'active' : ''}
          >
            Home
          </button>
          <button
            onClick={() => setCurrentPage('about')}
            className={currentPage === 'about' ? 'active' : ''}
          >
            About
          </button>
          <button
            onClick={() => setCurrentPage('menu')}
            className={currentPage === 'menu' ? 'active' : ''}
          >
            Menu
          </button>
          <button
            onClick={() => setCurrentPage('booking')}
            className={currentPage === 'booking' ? 'active' : ''}
          >
            Reservations
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;