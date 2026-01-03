import React from 'react';

function AboutPage() {
  return (
    <div className="page-wrapper about-page">
      <section className="section-padding container">
        <h1 className="about-title">About Little Lemon</h1>
        <div className="about-grid">
          <div>
            <h2 style={{ marginBottom: '1.5rem' }}>Our Story</h2>
            <p className="about-text">
              Little Lemon is a charming neighborhood bistro that serves simple food and classic cocktails in a lively but casual environment. The restaurant features a locally-sourced menu with daily specials.
            </p>
            <p className="about-text">
              Founded in 2015, our family-owned restaurant has been bringing the authentic flavors of the Mediterranean to Chicago. We believe in using only the freshest ingredients and traditional cooking methods passed down through generations.
            </p>
            <p className="about-text">
              Little Lemon Chicago is a family owned Mediterranean restaurant located in the heart of the city. The restaurant is run by brothers Mario and Adrian, who have always had a passion for cooking and serving delicious food. Growing up in a Mediterranean household, the brothers were exposed to traditional recipes from an early age, and they decided to bring those recipes to the masses with a modern twist. At Little Lemon, you can expect to find a menu full of classic dishes with a creative twist that makes them stand out from the rest. Whether you're looking for a quick lunch or a leisurely dinner, Little Lemon Chicago is the perfect place to indulge in a delicious meal in a cozy and welcoming atmosphere.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;