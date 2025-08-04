import React, { useEffect, useState } from 'react';
import './Explore.css';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

function Explore() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const [searchTerm, setSearchTerm] = useState("");

  const skills = [
    {
      name: "Vijay",
      skill: "Photography",
      location: "Chennai, Tamil Nadu",
      bio: "Street photographer from Chennai.",
      image: require("./Assets/Vijay.jpg")
    },
    {
      name: "Vicky",
      skill: "Cooking",
      location: "Madurai, Tamil Nadu",
      bio: "Home chef who loves South Indian cuisine.",
      image: require("./Assets/Vicky.jpg")
    },
    {
      name: "Ezhumalai",
      skill: "Frontend Development",
      location: "Tirunelveli, Tamil Nadu",
      bio: "Frontend dev building cool React apps.",
      image: require("./Assets/Ezhumalai.jpg")
    },
    {
      name: "Ancy",
      skill: "Painting",
      location: "Nagercoil, Tamil Nadu",
      bio: "Painter who tells stories with colors.",
      image: require("./Assets/Ancy.jpg")
    }
  ];

  const filteredSkills = skills.filter((person) =>
    person.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    person.skill.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="explore-container">
      <h2>Explore Local Skills</h2>

      <input
        type="text"
        placeholder="Search by name or skill..."
        className="search-box"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="card-grid">
        {filteredSkills.map((person, index) => (
          <div key={index} className="card" data-aos="fade-up">
            <img src={person.image} alt={person.name} />
            <h3>{person.name}</h3>
            <p><strong>🛠️ Skill:</strong> {person.skill}</p>
            <p><strong>📍 Location:</strong> {person.location}</p>
            <p><strong>📝 Bio:</strong> {person.bio}</p>
            <Link to={`/request/${person.name}`} className="contact-btn">
              Contact {person.name}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Explore;