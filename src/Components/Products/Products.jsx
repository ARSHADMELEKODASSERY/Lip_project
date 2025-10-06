import React from 'react';
import './Products.css';
import assets from '../../assets/assets';

const Products = () => {
  
    const cards = [
    { id: 1, img: assets?.Lip1, title: "LIP" },
    { id: 2, img: assets?.Face, title: "FACE" },
    { id: 3, img: assets?.Kits, title: "KITS" },
  ];

  return (
    <section>
        <div className="product">
            <h2>PLUMPING KITS</h2>
            <button>SHOP ALL KITS </button>
        </div>

              <div className="card-scroll-section">
        {cards.map((card) => (
          <div
            className="card"
            key={card.id}
            style={{ backgroundImage: `url(${card.img})` }}
          >
          </div>
        ))}
      </div>

    </section>
  )
}

export default Products