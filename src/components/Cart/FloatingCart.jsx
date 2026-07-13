import React, { useState } from 'react';
import './Cart.css';

const FloatingCart = ({ cartItems, onRemoveItem, onUpdateQuantity }) => {
  const [isOpen, setIsOpen] = useState(false);

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    const phoneNumber = "551124297161"; // (11) 2429-7161 com DDI do Brasil (55)
    
    let message = "Olá! Gostaria de fazer um pedido:\n\n";
    cartItems.forEach(item => {
      message += `${item.quantity}x ${item.name} - R$ ${(item.price * item.quantity).toFixed(2).replace('.', ',')}\n`;
    });
    
    message += `\n*Total: R$ ${totalPrice.toFixed(2).replace('.', ',')}*`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  if (totalItems === 0) return null;

  return (
    <div className={`floating-cart-container ${isOpen ? 'open' : ''}`}>
      {!isOpen && (
        <button className="cart-trigger pulse-glow" onClick={() => setIsOpen(true)}>
          <span className="cart-icon">🛒</span>
          <span className="cart-badge">{totalItems}</span>
        </button>
      )}

      {isOpen && (
        <div className="cart-panel">
          <div className="cart-header">
            <h3>Seu Pedido</h3>
            <button className="close-btn" onClick={() => setIsOpen(false)}>✕</button>
          </div>
          
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-info">
                  <span className="cart-item-name">{item.name}</span>
                  <span className="cart-item-price">R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}</span>
                </div>
                <div className="cart-item-actions">
                  <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-footer">
            <div className="cart-total">
              <span>Total:</span>
              <span>R$ {totalPrice.toFixed(2).replace('.', ',')}</span>
            </div>
            <button className="checkout-btn" onClick={handleCheckout}>
              Finalizar no WhatsApp
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FloatingCart;
