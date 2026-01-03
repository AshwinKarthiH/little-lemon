// src/components/Footer.js
import React from 'react';
import LOGO from '../logos/Footer-logo.png';
import { MapPin, Phone, Mail } from 'lucide-react';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <img src={LOGO} alt="Little Lemon Logo" className="footer-logo" />
        </div>
        
        <div>
          <h3>Contact</h3>
          <div style={{ color: '#ccc', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <p><MapPin size={16} style={{marginRight: '8px'}} />123 Citrus Lane, Chicago, IL</p>
            <p><Phone size={16} style={{marginRight: '8px'}} />(312) 555-0123</p>
            <p><Mail size={16} style={{marginRight: '8px'}} />info@littlelemon.com</p>
          </div>
        </div>
        
        <div>
          <h3>Hours</h3>
          <div style={{ color: '#ccc' }}>
            <p>Monday - Friday: 5pm - 11pm</p>
            <p>Saturday - Sunday: 12pm - 11pm</p>
          </div>
        </div>
      </div>
      <div className="container" style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid #444', textAlign: 'center', color: '#888' }}>
        <p>&copy; 2026 Little Lemon. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;