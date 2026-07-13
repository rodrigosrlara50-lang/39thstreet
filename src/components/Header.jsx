import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container header-content">
        <div className="logo">
          <span className="logo-text">39th STREET</span>
          <span className="logo-subtext">BURGER</span>
        </div>
        <nav className="nav-links">
          <a href="#menu" className="nav-link">Menu</a>
          <a href="#reviews" className="nav-link">Avaliações</a>
          <a href="#location" className="nav-link">Endereço</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
