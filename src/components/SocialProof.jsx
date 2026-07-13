import React from 'react';
import './SocialProof.css';

const reviews = [
  {
    id: 1,
    text: "Lanches ótimos, batata seca e bem temperada. O pão deles é surreal. O madisom é meu preferido.",
    author: "Cliente Google"
  },
  {
    id: 2,
    text: "A recepção foi ótima, o cardápio tem opções de lanches e bebidas deliciosas.",
    author: "Cliente Google"
  }
];

const SocialProof = () => {
  return (
    <section id="reviews" className="social-proof section-padding">
      <div className="container">
        <div className="social-proof-header">
          <h2 className="section-title">A Rua Fala</h2>
          <div className="google-rating">
            <span className="rating-score">4,7</span>
            <div className="stars">
              ⭐⭐⭐⭐⭐
            </div>
            <span className="rating-count">(162 avaliações no Google)</span>
          </div>
        </div>

        <div className="reviews-grid">
          {reviews.map((review) => (
            <div key={review.id} className="review-card">
              <div className="review-pin"></div>
              <p className="review-text">"{review.text}"</p>
              <div className="review-author">- {review.author}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;
