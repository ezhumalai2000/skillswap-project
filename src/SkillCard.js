import { Link } from "react-router-dom";
import "./SkillCard.css"; // optional if you're using styling

function SkillCard({ name, skill, bio, location, image }) {
  return (
    <Link
      to={`/profile/${name}`}
      state={{ name, skill, bio, location, image }}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div className="skill-card">
        <img src={image} alt={name} className="skill-card-image" />
        <div className="skill-card-info">
          <h3>{name}</h3>
          <p>🛠️ {skill}</p>
          <p className="location">📍 {location}</p>
          <p className="bio">📝 {bio}</p>
          <button
            onClick={(e) => {
              e.preventDefault(); // stops the Link from navigating!
              alert(`Skill request sent to ${name}`);
            }}
            style={{
              marginTop: "10px",
              padding: "8px 16px",
              backgroundColor: "#28a745",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer"
            }}
          >
            🤝 Send Request
          </button>
        </div>
      </div>
    </Link>
  );
}

export default SkillCard;