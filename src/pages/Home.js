import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
      <h1>Welcome to Book Shop</h1>
      <p>Discover your next favorite book</p>
      <div className="home-actions">
        <Link to="/books" className="cta-button">
          Browse Books
        </Link>
      </div>
    </div>
  );
}

export default Home;