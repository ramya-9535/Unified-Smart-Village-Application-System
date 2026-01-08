import React from 'react';
import "./Services.css";
import back1 from '../../assets/back1.jpeg';
import { assets } from '../../assets/assets';
import { NavLink } from 'react-router-dom';

const Services = () => {
  return (
    <div
      style={{
        backgroundImage: `url(${back1})`,
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '60vh',
        borderRadius: '20px'
      }}
    >
      <header>
        <h1>Comprehensive Rural <span style={{color:'lightgreen'}}>Technology Platform 🌱</span></h1>
        <p style={{color:'white'}}>Our integrated system brings together all essential rural services, empowering communities with data-driven insights and modern technology solutions.</p>
      </header>

      <div className='imagecont'>
        <div className="image-container">
          <img src={assets.land1} alt="landlord hub" className="Hub" />
          <div className="overlay-text">
            <NavLink to="/Hub" className="TextDec">Labour-Landlord Hub</NavLink>
          </div>
        </div>

        <div className="image-container">
          <img src={assets.slide7} alt="Tutorial" className="Tuto" />
          <div className="overlay-text">
            <NavLink to="/Tutorial" className="TextDec">Tutorial</NavLink>
            
          </div>
        </div>

        <div className="image-container">
          <img src={assets.npk1} alt="soil npk" className="Snpk" />
          <div className="overlay-text">
             <NavLink to="/soilnpk" className="TextDec"> Soil Fertility Analysis and Crop Recommendation</NavLink></div>
          

        </div>
      </div>
    </div>
  )
}

export default Services;
