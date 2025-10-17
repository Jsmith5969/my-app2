import React, { useState } from 'react';
import './App.css';

function App() {
  const [reservationForm, setReservationForm] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: 2
  });

  const [showConfirmation, setShowConfirmation] = useState(false);

  const menuItems = [
    { id: 1, name: 'Greek Salad', price: '$12.99', description: 'Fresh vegetables with feta cheese and olives' },
    { id: 2, name: 'Bruschetta', price: '$8.99', description: 'Toasted bread with fresh tomatoes and basil' },
    { id: 3, name: 'Grilled Fish', price: '$18.99', description: 'Catch of the day with lemon and herbs' },
    { id: 4, name: 'Lemon Dessert', price: '$6.99', description: 'Our signature lemon cake' },
    { id: 5, name: 'Pasta Primavera', price: '$14.99', description: 'Fresh pasta with seasonal vegetables' },
    { id: 6, name: 'Mediterranean Platter', price: '$16.99', description: 'Hummus, falafel, and pita bread' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setReservationForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowConfirmation(true);
    setTimeout(() => {
      setShowConfirmation(false);
      setReservationForm({
        name: '',
        email: '',
        date: '',
        time: '',
        guests: 2
      });
    }, 3000);
  };

  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <div className="container">
          <h1 className="logo">🍋 Little Lemon</h1>
          <nav>
            <a href="#home">Home</a>
            <a href="#menu">Menu</a>
            <a href="#reservations">Reservations</a>
            <a href="#about">About</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container">
          <div className="hero-content">
            <h2>Welcome to Little Lemon</h2>
            <p className="subtitle">Chicago</p>
            <p className="hero-text">
              We are a family-owned Mediterranean restaurant, focused on traditional recipes 
              served with a modern twist. Experience the finest flavors and warm hospitality.
            </p>
            <a href="#reservations" className="cta-button">Reserve a Table</a>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="menu">
        <div className="container">
          <h2>Our Specials</h2>
          <div className="menu-grid">
            {menuItems.map(item => (
              <div key={item.id} className="menu-item">
                <div className="menu-item-header">
                  <h3>{item.name}</h3>
                  <span className="price">{item.price}</span>
                </div>
                <p className="description">{item.description}</p>
                <button className="order-button">Order for Delivery</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reservations Section */}
      <section id="reservations" className="reservations">
        <div className="container">
          <h2>Reserve a Table</h2>
          {showConfirmation ? (
            <div className="confirmation">
              <p>✓ Thank you! Your reservation has been confirmed.</p>
              <p>We look forward to serving you!</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="reservation-form">
              <div className="form-group">
                <label htmlFor="name">Name:</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={reservationForm.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email:</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={reservationForm.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="date">Date:</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={reservationForm.date}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="time">Time:</label>
                <input
                  type="time"
                  id="time"
                  name="time"
                  value={reservationForm.time}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="guests">Number of Guests:</label>
                <select
                  id="guests"
                  name="guests"
                  value={reservationForm.guests}
                  onChange={handleInputChange}
                  required
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                  <option value="5">5 Guests</option>
                  <option value="6">6+ Guests</option>
                </select>
              </div>
              <button type="submit" className="submit-button">Make Reservation</button>
            </form>
          )}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <h2>About Little Lemon</h2>
          <div className="about-content">
            <p>
              Little Lemon is a charming neighborhood bistro that serves simple food and classic cocktails 
              in a lively but casual environment. The restaurant features a locally-sourced menu with daily 
              specials.
            </p>
            <p>
              Our family has been serving the Chicago community for over 20 years, bringing authentic 
              Mediterranean flavors to your table. We pride ourselves on using fresh, quality ingredients 
              and traditional cooking methods.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Contact Us</h3>
              <p>123 Main Street</p>
              <p>Chicago, IL 60601</p>
              <p>Phone: (312) 555-0123</p>
              <p>Email: info@littlelemon.com</p>
            </div>
            <div className="footer-section">
              <h3>Hours</h3>
              <p>Monday - Thursday: 11am - 10pm</p>
              <p>Friday - Saturday: 11am - 11pm</p>
              <p>Sunday: 10am - 9pm</p>
            </div>
            <div className="footer-section">
              <h3>Follow Us</h3>
              <p>Facebook | Instagram | Twitter</p>
            </div>
          </div>
          <p className="copyright">© 2024 Little Lemon Restaurant. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
