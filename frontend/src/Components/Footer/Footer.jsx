import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'
const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
          <div className="nav-left" >
                 <img src={assets.logo3} alt="logo" className="logo" />
                 Smart<span>Village</span>
               </div>
               <div className='unileft'>
  <p style={{color:"green"}}>Unified Smart Village Application System:</p>
  <ul>
    <li>Landlord–Labor Hub</li>
    <li>Tutorials</li>
    <li>Soil NPK Detection</li>
  </ul>
</div>

            <div className="footer-social-icon">
             <img src={assets.facebook_icon} alt="" />
             <img src={assets.twitter_icon} alt="" />
             <img src={assets.linkedin_icon} alt="" />
            </div>
        </div>
        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Account</li>
            <li>Privacy Policy</li>
            <li>Help</li>
          </ul>
          
          </div>
        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>+1-234-564-66</li>
            <li>sharadhi@gmail.com</li>
          </ul>

        </div>
       
      </div>
      <hr />
      <p className='footer-copyright'>Copyright 2024 @ agri.com -All Right Reserved.</p>

    </div>
  )
}

export default Footer