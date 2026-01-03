// src/Main.js
import React from 'react';
import { Link } from 'react-router-dom';
import headerlogo from './logos/headerlogo.png'; // Or your specific hero image
import greekSalad from './logos/greeksalad.png';
import bruschetta from './logos/bruschetta.png';
import lemonDessert from './logos/lemondessert.png';

function Main() {
  const specials = [
    { name: "Greek Salad", price: "$12.99", image: greekSalad, desc: "The famous greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons." },
    { name: "Bruschetta", price: "$5.99", image: bruschetta, desc: "Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil." },
    { name: "Lemon Dessert", price: "$5.00", image: lemonDessert, desc: "This comes straight from grandma’s recipe book, every last ingredient has been sourced and is as authentic as can be imagined." }
  ];

  const testimonials = [
    { id: 1, name: "Maria Sanchez", rating: "⭐⭐⭐⭐⭐", review: "Loved the bruschetta!", img: "https://i.pravatar.cc/150?img=1" },
    { id: 2, name: "Antony Clifton", rating: "⭐⭐⭐⭐⭐", review: "The best Greek salad in Chicago.", img: "https://i.pravatar.cc/150?img=11" },
    { id: 3, name: "Tamika Jackson", rating: "⭐⭐⭐⭐", review: "Great atmosphere and service.", img: "https://i.pravatar.cc/150?img=5" },
    { id: 4, name: "Brandon Ming", rating: "⭐⭐⭐⭐⭐", review: "Highly recommend the lemon dessert.", img: "https://i.pravatar.cc/150?img=8" },
  ];

  return (
    <>
      {/* 1. HERO SECTION */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-text">
            <h1>Little Lemon</h1>
            <h2>Chicago</h2>
            <p>We are a family owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.</p>
            <Link to="/booking">
              <button className="btn-primary" aria-label="Reserve a Table">Reserve a Table</button>
            </Link>
          </div>
          <div className="hero-image-container">
            {/* Ideally this is restauranfood.jpg, using placeholder for now */}
            <img src={headerlogo} alt="Little Lemon Restaurant Food" className="hero-img" />
          </div>
        </div>
      </section>

      {/* 2. SPECIALS SECTION */}
      <section className="specials-section container">
        <div className="specials-top">
          <h1>This weeks specials!</h1>
          <button className="btn-primary">Online Menu</button>
        </div>
        <div className="grid-container specials-cards">
          {specials.map((item, index) => (
            <article key={index} className="menu-card">
              <div className="card-image">
                <img src={item.image} alt={item.name} />
              </div>
              <div className="card-header">
                <h3>{item.name}</h3>
                <span className="price">{item.price}</span>
              </div>
              <div className="card-body">
                <p>{item.desc}</p>
              </div>
              <div className="card-footer">
                <Link to="/order" className="order-btn">Order a delivery 🚲</Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. TESTIMONIALS SECTION */}
      <section className="testimonials-section">
        <div className="container">
          <h2>Testimonials</h2>
          <div className="testimonials-grid">
            {testimonials.map((t) => (
              <div key={t.id} className="testimonial-card">
                <p>{t.rating}</p>
                <div className="testimonial-user">
                  <img src={t.img} alt={t.name} />
                  <span>{t.name}</span>
                </div>
                <p>"{t.review}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT SECTION */}
      <section className="about-section container">
        <div className="about-text">
          <h1>Little Lemon</h1>
          <h2>Chicago</h2>
          <p>
            Little Lemon is a charming neighborhood bistro that serves simple food and classic cocktails in a lively but casual environment. The restaurant features a locally-sourced menu with daily specials.
          </p>
        </div>
        <div className="about-images">
          {/* Placeholders for Mario and Adrian images */}
          <div className="about-img-1"></div>
          <div className="about-img-2"></div>
        </div>
      </section>
    </>
  );
}

export default Main;