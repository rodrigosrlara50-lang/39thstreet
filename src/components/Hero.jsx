import React, { useState, useEffect } from 'react';
import './Hero.css';

const Hero = () => {
  const [status, setStatus] = useState({ isOpen: false, text: '[FECHADO] • Abre ter. às 18:00' });

  useEffect(() => {
    // Lógica simples de horário de funcionamento para exibição dinâmica
    const checkStatus = () => {
      const now = new Date();
      const day = now.getDay(); // 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
      const hour = now.getHours();
      
      // Assumindo que abre Terça a Domingo, das 18h às 23h
      if (day >= 2 && day <= 6 && hour >= 18 && hour < 23) {
        setStatus({ isOpen: true, text: '[ABERTO] • Fechará às 23:00' });
      } else {
        setStatus({ isOpen: false, text: '[FECHADO] • Abre ter. às 18:00' });
      }
    };
    
    checkStatus();
    const interval = setInterval(checkStatus, 60000); // Check every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <div className="container hero-content animate-fade-in">
        <div className={`status-badge ${status.isOpen ? 'status-open' : 'status-closed'}`}>
          <span className="status-indicator"></span>
          {status.text}
        </div>
        
        <h1 className="hero-title">
          A NEW YORK BURGER JOINT<br />
          <span className="text-brand">WITHOUT LEAVING THE COUNTRYSIDE</span>
        </h1>
        
        <p className="hero-subtitle">
          Vibe urbana, ingredientes premium e a autêntica experiência de Nova York bem aqui em Itu.
        </p>
        
        <button className="cta-button" onClick={() => document.getElementById('menu').scrollIntoView({ behavior: 'smooth' })}>
          PEDIR AGORA
        </button>
      </div>
    </section>
  );
};

export default Hero;
