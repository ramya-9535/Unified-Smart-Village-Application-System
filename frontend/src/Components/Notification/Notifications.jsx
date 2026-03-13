import React, { useEffect, useState, useRef } from "react";
import "./Notifications.css";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [restrictedUntil, setRestrictedUntil] = useState(null);
  const [isRestricted, setIsRestricted] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const token = localStorage.getItem("token");
  const dropdownRef = useRef(null);

  const fetchNotificationsAndProfile = async () => {
    if (!token) return;

    try {
      const [notifRes, profileRes] = await Promise.all([
        fetch(" https://unified-smart-village-application-system.onrender.com/api/notifications/", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch(" https://unified-smart-village-application-system.onrender.com/api/users/profile", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      if (!notifRes.ok || !profileRes.ok) return;

      const notifData = await notifRes.json();
      const profileData = await profileRes.json();

      setNotifications(notifData || []);

      if (profileData.isRestricted && profileData.restrictedUntil) {
        const restrictionDate = new Date(profileData.restrictedUntil);
        if (restrictionDate > new Date()) {
          setRestrictedUntil(restrictionDate);
          setIsRestricted(true);
        } else {
          setRestrictedUntil(null);
          setIsRestricted(false);
        }
      } else {
        setRestrictedUntil(null);
        setIsRestricted(false);
      }
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchNotificationsAndProfile();
    const interval = setInterval(fetchNotificationsAndProfile, 10000);
    return () => clearInterval(interval);
  }, [token]);

  const unseenCount = notifications.filter(n => !n.seen).length;

  const handleBellClick = async () => {
    setShowDropdown(!showDropdown);

    if (unseenCount > 0 && token) {
      try {
        await fetch(" https://unified-smart-village-application-system.onrender.com/api/notifications/mark-read", {
          method: "PUT",
          headers: { Authorization: `Bearer ${token}` },
        });
        setNotifications(prev => prev.map(n => ({ ...n, seen: true })));
      } catch (err) {
        console.error("Mark notifications as read failed:", err);
      }
    }
  };

  useEffect(() => {
    const handleClickOutside = e => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!token) return null;

  return (
    <div className="notifications-wrapper" ref={dropdownRef}>
      <div className="bell-icon" onClick={handleBellClick}>
        🔔
        {unseenCount > 0 && <span className="notification-badge">{unseenCount}</span>}
      </div>

      {showDropdown && (
        <div className="notifications-dropdown">
          {isRestricted && restrictedUntil && (
            <div className="restriction-banner">
              🚫 You are restricted until <strong>{restrictedUntil.toDateString()}</strong>.<br />
              Please improve your performance to regain access.
            </div>
          )}

          <h2 className="notifications-title">🔔 Notifications</h2>

          {notifications.length === 0 ? (
            <p className="no-notifications">No new notifications.</p>
          ) : (
            <ul className="notification-list">
              {notifications.map((n, i) => (
                <li key={i} className={`notification-item ${n.seen ? "seen" : "unseen"}`}>
                  <div className="notification-content">
                    <p>{n.message}</p>
                    <span className="notification-date">{new Date(n.date).toLocaleDateString()}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default Notifications;
