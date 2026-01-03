import React from 'react';

function MenuPage() {
  const menuCategories = [
    {
      category: 'Appetizers',
      items: [
        { name: 'Greek Salad', price: '$12.99', description: 'Fresh lettuce, peppers, olives, and feta cheese' },
        { name: 'Bruschetta', price: '$5.99', description: 'Grilled bread with garlic and olive oil' },
        { name: 'Hummus Platter', price: '$8.99', description: 'House-made hummus with pita bread' },
        { name: 'Spanakopita', price: '$7.99', description: 'Spinach and feta in phyllo pastry' }
      ]
    },
    {
      category: 'Main Courses',
      items: [
        { name: 'Grilled Fish', price: '$24.99', description: 'Daily catch with lemon and herbs' },
        { name: 'Lamb Kebabs', price: '$22.99', description: 'Tender lamb with vegetables' },
        { name: 'Moussaka', price: '$18.99', description: 'Traditional layered eggplant dish' },
        { name: 'Pasta Primavera', price: '$16.99', description: 'Fresh pasta with seasonal vegetables' }
      ]
    },
    {
      category: 'Desserts',
      items: [
        { name: 'Lemon Dessert', price: '$5.00', description: "Grandma's secret recipe" },
        { name: 'Baklava', price: '$6.99', description: 'Honey and nut pastry' },
        { name: 'Tiramisu', price: '$7.99', description: 'Classic Italian dessert' },
        { name: 'Panna Cotta', price: '$6.99', description: 'Creamy vanilla dessert' }
      ]
    },
    {
      category: 'Beverages',
      items: [
        { name: 'Fresh Lemonade', price: '$3.99', description: 'House-made with real lemons' },
        { name: 'Greek Coffee', price: '$4.99', description: 'Traditional strong coffee' },
        { name: 'Wine Selection', price: '$8-15', description: 'Ask about our wine list' },
        { name: 'Sparkling Water', price: '$2.99', description: 'San Pellegrino' }
      ]
    }
  ];

  return (
    <div className="page-wrapper">
      <section className="hero-section menu-hero">
        <div className="container">
          <h1 className="hero-title">Our Menu</h1>
          <p>Authentic Mediterranean cuisine made fresh daily</p>
        </div>
      </section>
      
      <section className="container section-padding">
        {menuCategories.map((category, idx) => (
          <div key={idx} className="menu-category">
            <h2>{category.category}</h2>
            <div className="cards-grid">
              {category.items.map((item, itemIdx) => (
                <div key={itemIdx} className="menu-item">
                  <div className="card-header">
                    <h3 className="card-title">{item.name}</h3>
                    <span className="card-price">{item.price}</span>
                  </div>
                  <p className="card-description" style={{ marginBottom: 0 }}>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default MenuPage;