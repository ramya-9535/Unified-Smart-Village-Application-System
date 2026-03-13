import React, { useState, useEffect } from "react";
import axios from "axios";
import { assets } from "../../assets/assets";
import "./ProfileInfo.css";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({});
  const [appliedJobs, setAppliedJobs] = useState([]);

  const fetchUserProfile = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(" https://unified-smart-village-application-system.onrender.com/api/users/profile", {
        headers: { Authorization: `Bearer ${token}` },
      });

      const userData = res.data;
      setUser(userData);
      setFormData({
        firstName: userData.firstName || "",
        lastName: userData.lastName || "",
        village: userData.village || "",
        city: userData.city || "",
        phone: userData.phone || "",
        email: userData.email || "",
      });
    } catch (err) {
      console.error("Error fetching profile:", err);
    }
  };
const fetchAppliedJobs = async () => {
  try {
    const token = localStorage.getItem("token");
    const res = await axios.get(
      " https://unified-smart-village-application-system.onrender.com/api/users/applied-jobs",
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setAppliedJobs(res.data);
  } catch (err) {
    console.error("Error fetching applied jobs:", err);
  }
};




  useEffect(() => {
    fetchUserProfile();
    fetchAppliedJobs();
  }, []);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSave = async () => {
    if (!user?._id) return;
    try {
      const token = localStorage.getItem("token");
      const res = await axios.put(
        ` https://unified-smart-village-application-system.onrender.com/api/users/${user._id}`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const updatedUser = res.data.user || res.data;
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setUser(updatedUser);
      setEditing(false);
      fetchAppliedJobs();
      alert("✅ Profile updated successfully!");
    } catch (err) {
      console.error("Profile update error:", err);
      alert("❌ Failed to update profile. Please try again.");
    }
  };
  

  if (!user) return <p>Please log in to see your profile.</p>;

  return (
    <div className="profile-container">
      <div className="profile-header">
        <img src={assets.profile_icon} alt="Profile" className="profile-img" />
        <h2>
          {user.firstName} {user.lastName}
        </h2>

        <h3 className="user-rating">
          ⭐ Overall Rating:{" "}
          <span style={{ color: "#FFD700", fontWeight: "bold" }}>
            {user.averageRating || "No ratings yet"}
          </span>
        </h3>

        <button onClick={() => setEditing(!editing)} className="edit-btn">
          {editing ? "Cancel" : "Edit Profile"}
        </button>
      </div>

      <div className="profile-info">
        {editing ? (
          <div className="edit-form">
            {["firstName", "lastName", "village", "city", "phone", "email"].map(
              (field) => (
                <label key={field}>
                  {field.charAt(0).toUpperCase() + field.slice(1)}:
                  <input
                    type={field === "email" ? "email" : "text"}
                    name={field}
                    value={formData[field]}
                    onChange={handleChange}
                  />
                </label>
              )
            )}
            <button className="save-btn" onClick={handleSave}>
              Save Changes
            </button>
          </div>
        ) : (
          <div className="info-display">
            {[
              ["First Name", user.firstName],
              ["Last Name", user.lastName],
              ["Village", user.village],
              ["City", user.city],
              ["Phone", user.phone],
              ["Email", user.email],
            ].map(([key, value]) => (
              <div key={key} className="info-field">
                <strong>{key}:</strong> <span>{value}</span>
                <hr className="divider" />
              </div>
            ))}
          </div>
        )}
      </div>

    <div className="applied-jobs">
  <h3>Applied Jobs</h3>
  {appliedJobs.filter(job => {
    const workDate = new Date(job.workDate);
    const now = new Date();
    const diffDays = (now - workDate) / (1000 * 60 * 60 * 24); // difference in days
    return diffDays <= 5; 
  }).length === 0 ? (
    <p>No applied jobs yet.</p>
  ) : (
    <ul>
      {appliedJobs
        .filter(job => {
          const workDate = new Date(job.workDate);
          const now = new Date();
          const diffDays = (now - workDate) / (1000 * 60 * 60 * 24);
          return diffDays <= 5;
        })
        .map((job) => (
          <li key={job.jobId}>
            <p><strong>Job:</strong> {job.typeOfWork}</p>
            <p><strong>Work Date:</strong> {job.workDate}</p>
            {job.postedBy && (
              <div className="posted-by">
                <p><strong>Posted By:</strong> {job.postedBy.name}</p>
                <p><strong>Location:</strong> {job.postedBy.village}, {job.postedBy.city}</p>
                <p><strong>Phone:</strong> {job.postedBy.phone}</p>
              </div>
            )}
          </li>
        ))}
    </ul>
  )}
</div>


    </div>
  );
};

export default Profile;
