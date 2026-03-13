import React, { useEffect, useState } from "react";
import "./Myjobs.css";

const MyJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [ratings, setRatings] = useState({});
  const [comments, setComments] = useState({});
  const [currentUserId, setCurrentUserId] = useState(null);
  const token = localStorage.getItem("token");

  // Decode JWT safely to get current user ID
  useEffect(() => {
    if (!token) return;
    try {
      const payload = token.split(".")[1];
      const decoded = JSON.parse(atob(payload));
      setCurrentUserId(decoded.id);
    } catch (err) {
      console.warn("Invalid token, unable to decode:", err.message);
    }
  }, [token]);

  useEffect(() => {
  if (!token || !currentUserId) return;

  const fetchMyJobs = async () => {
    try {
      const res = await fetch(" https://unified-smart-village-application-system.onrender.com/api/works/myjobs", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Failed to fetch jobs");
      const data = await res.json();

      // ✅ Filter out jobs based on these conditions
      const now = new Date();

      const visibleJobs = data.filter((job) => {
        const appliedUsers = job.appliedUsers || [];
        const allRated = appliedUsers.length > 0 && appliedUsers.every((u) =>
          u.ratings?.some((r) => r.from === currentUserId && r.workId === job._id)
        );

        const noApplicants = appliedUsers.length === 0;
        const lastDatePassed = new Date(job.lastDate);
        const daysSinceLastDate = (now - lastDatePassed) / (1000 * 60 * 60 * 24);

        
        return !(allRated || (noApplicants && daysSinceLastDate > 3));
      });

     
      const sortedJobs = visibleJobs.sort((a, b) => {
        const aApplicants = a.appliedUsers?.length || 0;
        const bApplicants = b.appliedUsers?.length || 0;

        if (aApplicants === 0 && bApplicants === 0) return 0;
        if (aApplicants === 0) return 1;
        if (bApplicants === 0) return -1;

        return bApplicants - aApplicants; // More applicants = higher priority
      });

      setJobs(sortedJobs);
    } catch (err) {
      console.error("Error fetching jobs:", err.message);
    }
  };

  fetchMyJobs();
}, [token, currentUserId]);



  const handleRatingChange = (userId, jobId, value) => {
    setRatings((prev) => ({ ...prev, [`${userId}_${jobId}`]: value }));
  };

  const handleCommentChange = (userId, jobId, value) => {
    setComments((prev) => ({ ...prev, [`${userId}_${jobId}`]: value }));
  };

const submitRating = async (userId, workId) => {
  const score = ratings[`${userId}_${workId}`];
  const comment = comments[`${userId}_${workId}`] || "";

  if (!score) {
    alert("⚠️ Please select a rating before submitting!");
    return;
  }

  try {
    const res = await fetch(`https://unified-smart-village-application-system.onrender.com/api/rating/${userId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ workId, score: Number(score), comment }),
    });


      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to submit rating");

      alert("✅ Rating submitted successfully!");
      setRatings((prev) => ({ ...prev, [`${userId}_${jobId}`]: "" }));
      setComments((prev) => ({ ...prev, [`${userId}_${jobId}`]: "" }));

      // Update jobs state to mark as rated immediately
      setJobs((prevJobs) =>
        prevJobs.map((job) =>
          job._id === jobId
            ? {
                ...job,
                appliedUsers: job.appliedUsers.map((u) =>
                  u._id === userId
                    ? {
                        ...u,
                        ratings: [...(u.ratings || []), { from: currentUserId, workId: jobId }],
                      }
                    : u
                ),
              }
            : job
        )
      );
    } catch (err) {
      console.error("Rating submit error:", err.message);
      alert(`❌ ${err.message}`);
    }
  };

  return (
    <div className="myjobs">
      <h2>My Posted Jobs</h2>
      {jobs.length === 0 ? (
        <p>No jobs posted yet.</p>
      ) : (
        <div className="jobs-grid">
          {jobs.map((job) => {
            const hasApplicantsByUser = job.appliedUsers.some((u) => u._id === currentUserId);

            return (
              <div
  key={job._id}
  className={`job-card ${job.appliedUsers.length > 0 ? "has-applicants" : ""}`}
>

                <h3>{job.typeOfWork}</h3>
                <p>
                  <strong>Workers Needed:</strong> {job.workersNeeded}
                </p>
                <p>
                  <strong>Last Date:</strong> {job.lastDate}
                </p>
                <p>
                  <strong>Work Date:</strong> {job.workDate}
                </p>

                {/* Show applicants only if job has applicants or current user applied */}
                {job.appliedUsers.length > 0 && (
                  <>
                    <h4>Applicants:</h4>
                    <ul>
                      {job.appliedUsers.map((user) => {
                        const today = new Date();
                        const workDatePassed = new Date(job.workDate) < today;
                        const alreadyRated = user.ratings?.some(
                          (r) => r.workId === job._id && r.from === currentUserId
                        );

                        return (
                          <li key={`${job._id}_${user._id}`} className="applicant-item">
                            <p>
                              {user.firstName} {user.lastName} ({user.email}) - {user.phone} <br />
                              {user.village}, {user.city}
                            </p>

                            {workDatePassed ? (
                              alreadyRated ? (
                                <p className="rating-submitted">✅ Rating submitted</p>
                              ) : (
                                <div className="rating-section">
                                  <label>Give Rating:</label>
                                  <select
                                    onChange={(e) =>
                                      handleRatingChange(user._id, job._id, e.target.value)
                                    }
                                    value={ratings[`${user._id}_${job._id}`] || ""}
                                  >
                                    <option value="" disabled>
                                      Select
                                    </option>
                                    {[1, 2, 3, 4, 5].map((num) => (
                                      <option key={num} value={num}>
                                        {num} ⭐
                                      </option>
                                    ))}
                                  </select>

                                  <label>Comment (optional):</label>
                                  <input
                                    type="text"
                                    placeholder="Write feedback..."
                                    value={comments[`${user._id}_${job._id}`] || ""}
                                    onChange={(e) =>
                                      handleCommentChange(user._id, job._id, e.target.value)
                                    }
                                  />

                                  <button onClick={() => submitRating(user._id, job._id)} className="rate-btn">
                                   Submit
                                </button>

                                </div>
                              )
                            ) : (
                              <p className="pending-work">⏳ Work not yet completed</p>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyJobs;
