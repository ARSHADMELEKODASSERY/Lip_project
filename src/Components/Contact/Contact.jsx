import React from 'react';
import { FaInstagram } from "react-icons/fa";
import { FaMeta } from "react-icons/fa6";
import { FaTiktok } from "react-icons/fa";


import './Contact.css';


const Contact = () => {
  return (
    <section className='footer'>
      <div className="contactheads">
        {/* You can add social media header here later */}
      </div>

      <div className="upper">
        <div className="upper-up">
          <div className="upper-left">
            <h1>GET ON THE VIP LIST</h1>
            <p>Sign up for 15% off and be the first to know about our latest offers & news</p>
          </div>

          <div className="upper-right">
            <div className="input-row">
              <input type="text" placeholder="Your name" />
              <input type="text" placeholder="Your email" />
            </div>
            <button>Submit</button>
            <p>*By signing up, you agree to Our Privacy Policy</p>
          </div>
        </div>
      </div>

      <div className="bottom">
        <div className="col">
          <h2>SHOP</h2>  
          <p>Lip</p>
          <p>Face</p>
          <p>Kits</p>
          <p>Shop All </p>
        </div>
        <div className="col">
          <h2>ABOUT</h2>  
          <p>Our Story</p>
          <p>Clinically Proven</p>
        </div>
        <div className="col">
          <h2>HELP</h2>  
          <p>Contact Us</p>
          <p>FAQs</p>
        </div>
        <div className="col icons">
          <FaMeta />
          <FaInstagram />
          <FaTiktok />
        </div>
      </div>
    </section>
  );
};

export default Contact;
