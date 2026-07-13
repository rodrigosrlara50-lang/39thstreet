import React from 'react';

const ProductCard = ({ product, onAdd }) => {
  const { name, description, price, image, highlight, isCocktail } = product;

  return (
    <div className={`product-card ${isCocktail ? 'product-card-cocktail' : ''}`}>
      {highlight && <div className="product-highlight">{highlight}</div>}
      
      <div className="product-image-container">
        {image ? (
          <img src={image} alt={name} className="product-image" loading="lazy" />
        ) : (
          <div className="product-image-placeholder">
            <span>Imagem em breve</span>
          </div>
        )}
      </div>
      
      <div className="product-info">
        <h3 className="product-name">{name}</h3>
        {description && <p className="product-description">{description}</p>}
        
        <div className="product-footer">
          <span className="product-price">
            R$ {price.toFixed(2).replace('.', ',')}
          </span>
          <button className="add-button" onClick={() => onAdd(product)} aria-label={`Adicionar ${name} ao carrinho`}>
            + Adicionar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
