import React, { useState } from "react";
import "./PostWorkModal.css"; 

const PostWorkModal = ({ onClose }) => {
  const [work, setWork] = useState({
    typeOfWork: "",
    workersNeeded: "",
    lastDate: "",
    workDate: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setWork((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please log in to post work!");
      return;
    }

    try {
  
      const res = await fetch(" https://unified-smart-village-application-system.onrender.com/api/works/post", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(work),
      });

      const data = await res.json();

      if (res.ok) {
        alert("✅ Work posted successfully!");
        onClose();
      } else {
        alert(data.message || "Failed to post work.");
      }
    } catch (err) {
      console.error("❌ Error posting work:", err);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h2 className="modal-title">Post Work</h2>
        <form onSubmit={handleSubmit} className="modal-form">
          <input
            type="text"
            name="typeOfWork"
            placeholder="Type of Work"
            value={work.typeOfWork}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="workersNeeded"
            placeholder="Workers Needed"
            value={work.workersNeeded}
            onChange={handleChange}
            required
          />
          <label>Last Date to Apply</label>
          <input
            type="date"
            name="lastDate"
            value={work.lastDate}
            onChange={handleChange}
            required
          />
          <label>Work Date</label>
          <input
            type="date"
            name="workDate"
            value={work.workDate}
            onChange={handleChange}
            required
          />

          <div className="modal-buttons">
            <button type="submit" className="post-btn">
              Post
            </button>
            <button type="button" onClick={onClose} className="cancel-btn">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostWorkModal;
