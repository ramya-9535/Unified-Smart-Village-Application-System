import React, { useEffect, useState } from "react";
import "./WorkList.css";

const WorkList = () => {
  const [works, setWorks] = useState([]);
  const [search, setSearch] = useState(""); 
  const [showPopup, setShowPopup] = useState(false);
  const [selectedWork, setSelectedWork] = useState(null);

  const storedUser = localStorage.getItem("user");
  const loggedInUser = storedUser ? JSON.parse(storedUser) : null;

  useEffect(() => {
    const fetchWorks = async () => {
      try {
        const res = await fetch(" https://unified-smart-village-application-system.onrender.com/api/works/all");
        const data = await res.json();

        if (Array.isArray(data)) {
          const today = new Date();

          const validWorks = data.filter((w) => {
            const lastDateObj = new Date(w.lastDate);
            const workDateObj = new Date(w.workDate);

            if (workDateObj <= lastDateObj) return false;

            const maxWorkDate = new Date(lastDateObj);
            maxWorkDate.setDate(maxWorkDate.getDate() + 21);
            if (workDateObj > maxWorkDate) return false;

            const lastDatePlus1 = new Date(lastDateObj);
            lastDatePlus1.setDate(lastDatePlus1.getDate() + 1);
            if (today > lastDatePlus1) return false;

            return true;
          });

          setWorks(validWorks);
        } else {
          setWorks([]);
        }
      } catch (err) {
        console.error("Error fetching works:", err);
        setWorks([]);
      }
    };

    fetchWorks();
  }, []);

 
  const filteredWorks = works.filter((w) => {
    const searchTerm = search.toLowerCase();
    return (
      w.user?.city?.toLowerCase().includes(searchTerm) ||
      w.user?.village?.toLowerCase().includes(searchTerm) ||
      w.user?.firstName?.toLowerCase().includes(searchTerm) ||
      w.user?.lastName?.toLowerCase().includes(searchTerm)
    );
  });


  const localJobs = filteredWorks.filter((w) => w.user?.city === loggedInUser?.city);
  const otherJobs = filteredWorks.filter((w) => w.user?.city !== loggedInUser?.city);

  const handleApply = (work) => {
    if (!loggedInUser) {
      alert("⚠️ Please login before applying for a job.");
      return;
    }

    const posterId = work.user?._id || work.user?.id || work.userId || work.postedBy;
    if (posterId === loggedInUser.id || posterId === loggedInUser._id) {
      alert("⚠️ You cannot apply for your own job posting.");
      return;
    }

    setSelectedWork(work);
    setShowPopup(true);
  };

  const confirmApply = async () => {
    if (!loggedInUser || !selectedWork) return;

    const token = localStorage.getItem("token");

    try {
      const res = await fetch(" https://unified-smart-village-application-system.onrender.com/api/applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          workId: selectedWork._id,
          userId: loggedInUser.id,
          firstName: loggedInUser.firstName,
          lastName: loggedInUser.lastName,
          village: loggedInUser.village,
          city: loggedInUser.city,
          email: loggedInUser.email,
          phone: loggedInUser.phone,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        alert(data.error || "Failed to apply");
        return;
      }

      alert(data.message || "✅ Application submitted successfully!");
      setShowPopup(false);
      setSelectedWork(null);
    } catch (err) {
      console.error("Error submitting application:", err);
      alert("❌ Something went wrong.");
    }
  };

  const renderJobs = (jobList) => {
    return jobList.map((w) => {
      const today = new Date();
      const lastDateObj = new Date(w.lastDate);
      const isDeadlinePassed = today > lastDateObj;

      const posterId = w.user?._id || w.user?.id || w.userId || w.postedBy;
      const isOwnJob = posterId === loggedInUser?._id || posterId === loggedInUser?.id;

      return (
        <div key={w._id} className="job-card">
          <h3>{w.typeOfWork}</h3>
          <p>
            <strong>Workers Needed:</strong> {w.workersNeeded}
          </p>
          <p>
            <strong>Last Date:</strong> {w.lastDate}
          </p>
          <p>
            <strong>Work Date:</strong> {w.workDate}
          </p>
          <p>
            <strong>Posted by:</strong> {w.user?.firstName} {w.user?.lastName},{" "}
            {w.user?.village}, {w.user?.city}
          </p>
          <p>
            <strong>Contact:</strong> {w.user?.email}, {w.user?.phone}
          </p>

          {isDeadlinePassed ? (
            <p className="deadline-passed">❌ Deadline Passed</p>
          ) : isOwnJob ? (
            <p className="own-job">👨‍🌾 You posted this job</p>
          ) : (
            <button
              type="button"
              onClick={() => handleApply(w)}
              disabled={w.appliedUsers?.includes(loggedInUser?.id)}
              className="apply-button"
            >
              {w.appliedUsers?.includes(loggedInUser?.id) ? "Already Applied" : "Apply"}
            </button>
          )}
        </div>
      );
    });
  };

  return (
    <div className="worklist">
      <h2>Available Jobs</h2>

    
      <input
        type="text"
        placeholder="Search by city or poster name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-bar"
      />

     
      <h3>Jobs in your location</h3>
      {localJobs.length === 0 ? <p>No local jobs available.</p> : <div className="worklist-container">{renderJobs(localJobs)}</div>}

    
      <h3>Other Jobs</h3>
      {otherJobs.length === 0 ? <p>No other jobs available.</p> : <div className="worklist-container">{renderJobs(otherJobs)}</div>}

      
      {showPopup && selectedWork && (
        <div className="popup">
          <div className="popup-content">
            <h3 className="con">Confirm Application</h3>
            <p>
              <strong>Job:</strong> {selectedWork.typeOfWork}
            </p>
            <p>
              <strong>Name:</strong> {loggedInUser?.firstName} {loggedInUser?.lastName}
            </p>
            <p>
              <strong>Email:</strong> {loggedInUser?.email}
            </p>
            <p>
              <strong>Village:</strong> {loggedInUser?.village}
            </p>
            <p>
              <strong>City:</strong> {loggedInUser?.city}
            </p>

            <button type="button" onClick={confirmApply}>
              ✅ Apply
            </button>
            <button type="button" onClick={() => setShowPopup(false)}>
              ❌ Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default WorkList;
