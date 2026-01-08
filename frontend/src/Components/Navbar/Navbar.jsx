import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { assets } from "../../assets/assets";
import Notification from "../Notification/Notifications.jsx";
import "./Navbar.css";

const Navbar = ({ setShowLogin }) => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
  const savedUser = localStorage.getItem("user");

  if (savedUser && savedUser.trim() !== "" && savedUser !== "undefined" && savedUser !== "null") {
    try {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
    } catch (err) {
      console.error("Failed to parse user from localStorage:", err);
      localStorage.removeItem("user"); // remove invalid data
      setUser(null);
    }
  } else {
    setUser(null);
  }
}, []);


  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    window.location.reload();
  };

  const goToMyJobs = () => {
    navigate("/myjobs");
  };

  return (
    <nav className="navbar">
      {/* Left Section */}
      <div className="nav-left">
        <img src={assets.logo3} alt="logo" className="logo" />
        Smart<span>Village</span>
      </div>

      {/* Center Section */}
      <div className="nav-center">
        <NavLink
          to="/"
          className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
        >
          Home
        </NavLink>

        <div className="nav-link dropdown-wrapper">
          Services ▾
          <div className="dropdown-menu">
            <NavLink to="/Hub">Labour-Landlord Hub</NavLink>
            <NavLink to="/Tutorial">Tutorials</NavLink>
            <NavLink to="/SoilNPK">Soil Fertility Analysis and Crop Recommendation</NavLink>
          </div>
        </div>

        <NavLink
          to="/Contact"
          className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
        >
          Contact
        </NavLink>
        <NavLink
          to="/About"
          className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
        >
          About
        </NavLink>
      </div>

      {/* Right Section */}
      <div className="nav-right">
        {user ? (
          <div className="profile-menu">
            {/* Clicking profile picture goes to My Posted Jobs */}
            <img
              src={assets.profile_icon}
              alt="profile"
              className="profile-icon"
              onClick={goToMyJobs}
              style={{ cursor: "pointer" }}
            />
            <span>{user.firstName} {user.lastName}</span>
            <button className="logout-btn" onClick={logout}>
              <img src={assets.logout_icon} alt="logout" />
            </button>
          </div>
        ) : (
          <button className="sign-in-btn" onClick={() => setShowLogin(true)}>
            Sign In
          </button>
        )}
        <Notification/>
      </div>
    </nav>
  );
};

export default Navbar;
