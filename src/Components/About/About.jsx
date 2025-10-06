import React from 'react';
import assets  from '../../assets/assets';
import './About.css';

const About = () => {
    const cards = [
    { id: 1, img: assets?.Lip1, title: "LIP" },
    { id: 2, img: assets?.Face, title: "FACE" },
    { id: 3, img: assets?.Kits, title: "KITS" },
  ];
  return (
    <section className='about'>

      <div className="card-scroll-section">
        {cards.map((card) => (
          <div
            className="card"
            key={card.id}
            style={{ backgroundImage: `url(${card.img})` }}
          >
            <div className="card-overlay">
               <h4 className='shop'>SHOP</h4> 
              <h4 className='titles'>{card.title}</h4>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default About