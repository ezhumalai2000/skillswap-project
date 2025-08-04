import React, { useEffect, useState } from 'react';
import './RequestTracker.css';
import AOS from 'aos';
import 'aos/dist/aos.css';

function RequestTracker() {
  const [requests, setRequests] = useState([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    AOS.init({ duration: 800, once: true });

    const stored = JSON.parse(localStorage.getItem("skillRequests")) || [];
    setRequests(stored);
  }, []);

  const sortedRequests = [...requests].sort((a, b) => b.id - a.id);

  const filteredRequests =
    filter === "All"
      ? sortedRequests
      : sortedRequests.filter(req => req.status === filter);

  const updateStatus = (id, newStatus) => {
    const updated = requests.map((r) =>
      r.id === id ? { ...r, status: newStatus } : r
    );
    setRequests(updated);
    localStorage.setItem("skillRequests", JSON.stringify(updated));
  };

  return (
    <div className="request-container">
      <h2>Your Skill Requests</h2>

      <div className="filter-buttons">
        {["All", "Pending", "Accepted", "Rejected"].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={filter === type ? "active-filter" : ""}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="request-list">
        {filteredRequests.length === 0 ? (
          <p className="empty-message">No requests found for "{filter}".</p>
        ) : (
          filteredRequests.map((req) => (
            <div
              key={req.id}
              className={`request-card ${req.status.toLowerCase()}`}
              data-aos="fade-up"
            >
              <h3>{req.skill}</h3>
              <p><strong>Requested from:</strong> {req.user}</p>
              <p><strong>Time:</strong> {req.time}</p>
              <span className="status">
                {req.status === "Pending" && "🕒 Pending"}
                {req.status === "Accepted" && "✅ Accepted"}
                {req.status === "Rejected" && "❌ Rejected"}
              </span>

              {req.status === "Pending" && (
                <div className="action-buttons">
                  <button onClick={() => updateStatus(req.id, "Accepted")}>Accept</button>
                  <button onClick={() => updateStatus(req.id, "Rejected")}>Reject</button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default RequestTracker;