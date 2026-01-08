import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "../Pages/Home/Home.jsx";
import Hub from "../Pages/Labour-LanlordHub/LabourLanlordHub.jsx";
import Tutorial from "../Pages/Toutorial/Toutorial.jsx";
import Navbar from "../Components/Navbar/Navbar.jsx";
import LoginPopUp from "../Components/LoginPopUp/LoginPopUp.jsx";
import Footer from '../Components/Footer/Footer.jsx';
import SoilNpk from '../Pages/SoilNpk/SoilNpk.jsx';
import ProtectedRoute from '../Components/ProtectedRoute.jsx';
import Profile from '../Pages/Profile/Profile.jsx'

const Main = () => {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      {/* Login popup overlay */}
      {showLogin && <LoginPopUp setShowLogin={setShowLogin} />}

      <Router>
        <div style={{ padding: "20px" }}>
          <Navbar setShowLogin={setShowLogin} />

          <Routes>
            <Route path="/" element={<Home setShowLogin={setShowLogin} />} />
            <Route path="/Tutorial" element={<Tutorial />} />
            <Route path='/soilnpk' element={<SoilNpk/>}/>
            <Route path='/myjobs' element={<Profile/>}/>
          
             <Route
          path="/Hub"
          element={
            <ProtectedRoute>
              <Hub />
            </ProtectedRoute>
          }
        />
          </Routes>
        </div>
      </Router>

      <Footer />
    </>
  );
};

export default Main;
