// src/pages/HomePage.js
import React from 'react';
import { Star } from 'lucide-react';
import greekSalad from '../logos/greeksalad.png';
import bruschetta from '../logos/bruschetta.png';
import lemonDessert from '../logos/lemondessert.png';
import mainHeader from '../logos/main-header.png'; // Importing the correct hero image

function HomePage({ setCurrentPage }) {
  const specials = [
    {
      name: 'Greek Salad',
      price: '$12.99',
      description: 'The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.',
      image: greekSalad
    },
    {
      name: 'Bruschetta',
      price: '$5.99',
      description: 'Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.',
      image: bruschetta
    },
    {
      name: 'Lemon Dessert',
      price: '$5.00',
      description: "This comes straight from grandma's recipe book, every last ingredient has been sourced and is as authentic as can be imagined.",
      image: lemonDessert
    }
  ];

  const testimonials = [
    { name: 'Sarah M.', rating: 5, text: 'Amazing food and atmosphere! The lemon dessert is to die for.' },
    { name: 'John D.', rating: 5, text: 'Best Mediterranean restaurant in Chicago. Highly recommend!' },
    { name: 'Emma L.', rating: 5, text: 'Great service and authentic flavors. Will definitely come back!' },
    { name: 'Michael R.', rating: 5, text: 'The Greek salad is incredible. Fresh ingredients every time.' }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-text-content">
            <h1 className="hero-title">Little Lemon</h1>
            <h2 className="hero-subtitle">Chicago</h2>
            <p className="hero-description">
              We are a family owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.
            </p>
            <button
              onClick={() => setCurrentPage('booking')}
              className="btn-primary"
            >
              Reserve a Table
            </button>
          </div>
          <div className="hero-image-container">
            <img src={mainHeader} alt="Little Lemon Restaurant Food" className="hero-image" />
          </div>
        </div>
      </section>

      <section className="section-padding container">
        <div className="specials-header">
          <h2>This week's specials!</h2>
          <button 
             onClick={() => setCurrentPage('menu')}
             className="btn-primary"
          >
            Online Menu
          </button>
        </div>
        <div className="cards-grid">
          {specials.map((special, idx) => (
            <div key={idx} className="card">
              <div className="card-image">
                <img src={special.image} alt={special.name} />
              </div>
              <div className="card-content">
                <div className="card-header">
                  <h3 className="card-title">{special.name}</h3>
                  <span className="card-price">{special.price}</span>
                </div>
                <p className="card-description">{special.description}</p>
                <button className="btn-delivery">
                  Order a delivery →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="container">
          <h2>Testimonials</h2>
          <div className="cards-grid">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="testimonial-card">
                <div className="stars">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="#F4CE14" stroke="#F4CE14" />
                  ))}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <p className="testimonial-author">{testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;