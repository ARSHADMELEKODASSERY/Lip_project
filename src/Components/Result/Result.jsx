import React from 'react';
import assets from '../../assets/assets';
import './Result.css';

const Result = () => {
  return (
    <section>
        <div className="results">
            <img src={assets?.Lipmatte} alt="" />
        </div>
        <div className="result-desc">
            <h1 className='text-center'>PRODUCTS PROVEN</h1>
            <h1>TO PLUMPS</h1>
            <p className='plump'>Clean, conscious and clinically proven, our plumpers deliver real results so you can plump</p>
            <p>up your beauty, naturally.</p>
            <div className="plump-div">
                <button>SEE THE RESULTS</button>
            </div>
        </div>


<div className="trend">
  <div className="left">
    <img src={assets?.TrendLips} alt="Juicy Lips" className="trend-img" />
    <div className="left-overlay">
     <button> TRENDING ON TIKTOK </button>
    <h2>YOUR LIPS</h2>
    <h2>BUT JUICIER</h2>
  </div>
  </div>

  <div className="right">
    <div className="imgsec">
      <img src={assets?.LipRight} alt="Lip Product" />
    </div>
    <div className="right-bottom">
      <h3>PLUMP JUICE</h3>
      <p>Coconut<span>.</span><span>Clear</span></p>
      <p>€18.00</p>
      <button>ADD TO CART</button>
    </div>
  </div>
</div>




    </section>
  )
}

export default Result