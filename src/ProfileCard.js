import React from 'react';
import { useNavigate } from 'react-router-dom';

function ProfileCard({ name, skill, location, image }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/profile/${name}`, {
      state: { name, skill, location }
    });
  };

  return (
    <div onClick={handleClick} style={{
      border: "1px solid #ddd",
      borderRadius: "10px",
      padding: "1rem",
      marginBottom: "1rem",
      cursor: "pointer"
    }}>
<img
  src={image}
  alt={`${name}'s profile`}
  style={{
    width: "100%",
    borderRadius: "10px",
    marginBottom: "1rem"
  }}
/> 
      <h3>{name}</h3>
      <p><strong>Skill:</strong> {skill}</p>
      <p><strong>Location:</strong> {location}</p>
    </div>
  );
}

export default ProfileCard;