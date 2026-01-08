import React, { useState } from "react";
import "./HubHeader.css";
import hompp from "../../assets/hompp.jpeg";
import PostWorkModal from "../PostWorkModal/PostWorkModal";

const HubHeader = () => {
  const [showPostWork, setShowPostWork] = useState(false);

  // ✅ get user from localStorage (or context if you have auth provider)
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="header" style={{ backgroundImage: `url(${hompp})` }}>
      <div className="header-contents">
        <h2>Welcome to a pact built on trust.</h2>
        <p>
          Empowering farmers and workers with smart tools for seamless labor
          management and advanced fertilizer detection.
        </p>
        {user && (
          <button
            className="post-work-btn"
            onClick={() => setShowPostWork(true)}
          >
            Post Work
          </button>
        )}
      </div>

      
      {showPostWork && (
        <PostWorkModal onClose={() => setShowPostWork(false)} user={user} />
      )}
    </div>
  );
};

export default HubHeader;
