import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer id="location" className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <h2 className="footer-logo">39th STREET BURGER</h2>
          <p className="footer-tagline">A New York burger joint without leaving the countryside</p>
        </div>

        <div className="footer-info">
          <div className="info-block">
            <h4>Endereço</h4>
            <p>R. García Moreno, 131</p>
            <p>Jardim Corazza, Itu - SP</p>
          </div>

          <div className="info-block">
            <h4>Social</h4>
            <p>
              <a href="https://instagram.com/39thstreetburger" target="_blank" rel="noopener noreferrer">
                @39thstreetburger
              </a>
            </p>
          </div>

          <div className="info-block">
            <h4>Informação</h4>
            <p className="highlight-info">Pico de permanência: 45 min a 1,5 h</p>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} 39th Street Burger. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
};

export default Footer;
