import React from 'react';
import assets from '../../assets/assets';
import './Shop.css';

const Shop = () => {
  const cards = [
    { id: 1, img: assets?.Shopping, title: "LIP" },
    { id: 2, img: assets?.Shopping1, title: "FACE" },
    { id: 3, img: assets?.Shopping2, title: "KITS" },
    { id: 3, img: assets?.Shopping3, title: "KITS" },

  ];

  return (
    <section className='shop'>
        <div className="shop-header">
            <h2>BEST IN PLUMP</h2>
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

export default Shop