import React from 'react';
import './Home.css';

function Home() {
  return (
    <section className='home'>
      {/* Outer box */}
      <div className='inner-box'>
        <div className='home-header'>
          <h2>FREE UK SHIPPING ON ORDERS OVER $40</h2>
        </div>

        {/* Nav section */}
        <div className="nav">
          <div className="left-navs">
            <span>SHOP</span>
            <span>ABOUT</span>
            <span>LEARN</span>
          </div>

          <div className="navheader">
            <h2 className="projects">PROJECT</h2>
          </div>

          <div className="right-navs">
            <button className="nav-btn">SEARCH</button>
            <button className="nav-btn">CART</button>
          </div>
        </div>
        <div className="description">
          <h1>BIG LIPS,</h1>
          <h1>BIGGER ENERGY</h1>
          <div className="description1">
            <h5>Our famous lip liner lines,fills and plumps so you can cheat</h5>
            <h5>your wat to an instant lip lift.</h5>
          </div>
            <button>SHOP PLUMP & FILL</button>
        </div>
      </div>
    </section>
  );
}

export default Home;
