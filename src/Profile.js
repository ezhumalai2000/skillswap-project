import React from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";

function Profile() {
  const location = useLocation();
  const navigate = useNavigate();

  const { name, skill, bio, image, location: userLocation } = location.state || {};

  if (!name) {
    return (
      <div style={{ padding: "30px", textAlign: "center" }}>
        <h2>No profile data available</h2>
        <Link to="/explore">
          <button style={{
            marginTop: "20px",
            padding: "10px 20px",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer"
          }}>
            ← Back to Explore
          </button>
        </Link>
      </div>
    );
  }

  return (
    <div style={{
      padding: "30px",
      textAlign: "center",
      backgroundColor: "#f9f9f9",
      borderRadius: "10px",
      maxWidth: "90%",
      minWidth: "300px",
      margin: "40px auto",
      boxShadow: "0 0 10px rgba(0,0,0,0.1)"
    }}>
      <h2>{name}'s Profile</h2>
      {image && (
        <img
          src={image}
          alt={name}
          style={{ width: "150px", borderRadius: "50%", marginBottom: "20px" }}
        />
      )}
      <p><strong>🛠️ Skill:</strong> {skill}</p>
      <p><strong>📍 Location:</strong> {userLocation}</p>
      <p><strong>📝 Bio:</strong> {bio}</p>

      <button
        onClick={() => alert(`Skill request sent to ${name}`)}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          backgroundColor: "#28a745",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        🤝 Send Request
      </button>

      <br />

      <Link to="/explore">
        <button style={{
          marginTop: "15px",
          padding: "10px 20px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer"
        }}>
          ← Back to Explore
        </button>
      </Link>
    </div>
  );
}

export default Profile;