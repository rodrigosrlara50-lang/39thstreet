import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { categories, menuItems } from '../../cms/menuData';
import './Menu.css';

const MenuSection = ({ onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState('destaques');

  // Filtrar itens pela categoria ativa.
  // Se for "destaques", podemos pegar alguns itens específicos ou simular.
  // Aqui vamos simular "destaques" como os itens que tem a flag isPopular ou os primeiros de algumas categorias
  const filteredItems = activeCategory === 'destaques' 
    ? menuItems.filter(item => item.isPopular || item.categoryId === 'burgers').slice(0, 8)
    : menuItems.filter(item => item.categoryId === activeCategory);

  return (
    <section id="menu" className="menu-section section-padding">
      <div className="container">
        <h2 className="section-title" style={{ textAlign: 'center', marginBottom: 'var(--spacing-2xl)' }}>Cardápio</h2>
        
        <div className="category-filters">
          {categories.map(category => (
            <button
              key={category.id}
              className={`category-button ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {filteredItems.map(item => (
            <ProductCard key={item.id} product={item} onAdd={onAddToCart} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
