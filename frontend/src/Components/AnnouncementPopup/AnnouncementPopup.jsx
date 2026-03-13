import React, { useState, useEffect } from "react";
import "./AnnouncementPopup.css";
import noti from "../Images/notification_icon_black.png";

const GovSchemeButton = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      const response = await fetch(" https://unified-smart-village-application-system.onrender.com/api/announcements");
      if (!response.ok) {
        throw new Error("Failed to fetch announcements");
      }
      const data = await response.json();
      setAnnouncements(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (showPopup) {
      fetchAnnouncements();
    }
  }, [showPopup]);

  const togglePopup = () => {
    setShowPopup(!showPopup);
  };

  return (
    <>
 
      <button className="gov-btn" onClick={togglePopup}>
        <img src={noti} alt="Gov Schemes" />
      </button>
      {showPopup && (
        <div className="gov-popup-overlay" onClick={togglePopup}>
          <div className="gov-popup" onClick={(e) => e.stopPropagation()}>
            <div className="gov-popup-header">
              <h3>📢 Announcements</h3>
              <span className="gov-close-btn" onClick={togglePopup}>
                &times;
              </span>
            </div>
           <div className="gov-popup-content">
  {loading ? (
    <p>Loading announcements...</p>
  ) : error ? (
    <p style={{ color: "red" }}>⚠ {error}</p>
  ) : announcements.length > 0 ? (
    <ul>
      {announcements.map((item) => (
        <li key={item._id}>
          <strong>{item.title}</strong>
          <br />
          <span>{item.description}</span>
          <br />
          <small style={{ color: "#888" }}>
            {new Date(item.date).toLocaleDateString()}
          </small>
          <br />
          {item.link && (
            <a 
              href={item.link} 
              target="_blank" 
              rel="noopener noreferrer"
              style={{ color: "#007BFF" }}
            >
              Visit Website
            </a>
          )}
        </li>
      ))}
    </ul>
  ) : (
    <p>No announcements available</p>
  )}
</div>

          </div>
        </div>
      )}
    </>
  );
};

export default GovSchemeButton;
