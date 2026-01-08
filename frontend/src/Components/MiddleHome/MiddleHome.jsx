import React from "react";
import './MiddleHome.css';
import { assets } from "../../assets/assets"; // Corrected duplicate import

function MiddleHome({ setShowLogin }) {
  return (
    <div className="container">
      <main>
        <section className="services-wrapper">
          <div className="services">
            <div className="service">
              <div className="icon">👥</div>
              <h2>Landlord-Labor Hub</h2>
              <p>Digital bridge connecting landowners with farm laborers...</p>
            </div>
            <div className="service">
              <div className="icon">⚗️</div>
              <h2>NPK Soil Analysis</h2>
              <p>Advanced soil health monitoring system...</p>
            </div>
            <div className="service">
              <div className="icon">▶️</div>
              <h2>Tutorials</h2>
              <p>Real-time updates on government programs...</p>
            </div>
            <div className="service">
              <div className="icon">🤖</div>
              <h2>AI-Powered Chatbot</h2>
              <p>Instant assistance and expert guidance...</p>
            </div>
            <div className="service">
              <div className="icon">📈</div>
              <h2>Smart Suggestion System</h2>
              <p>Tailored recommendations for crop management...</p>
            </div>
          </div>
        </section>

        <section className="impact-section">
          <h2>Empowering Rural Communities Through Digital Innovation</h2>
          <p>
            Our platform bridges the digital divide by providing accessible, user-friendly 
            technology solutions that enhance productivity, create employment opportunities, 
            and promote sustainable development.
          </p>

          <div className="impact-content">
            <div className="image-cont">
              <img src={assets.midfarm} alt="Digital Innovation 1" />
              <img src={assets.midnpk} alt="Digital Innovation 2" />
            </div>

            <div className="points">
              <div className="point">✔ Comprehensive Rural Solutions</div>
              <div className="point">✔ Easy Labor & Resource Management</div>
              <div className="point">✔ Access to Expert Agricultural Guidance</div>
              <div className="point">✔ Real-Time Updates on Schemes & Programs</div>
              <div className="point">✔ Customer services through AI</div>
            </div>
          </div>

         
        </section>
      </main>
    </div>
  );
}

export default MiddleHome;
