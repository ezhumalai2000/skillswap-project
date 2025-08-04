import React, { useState } from 'react';
import './MySkills.css'; // Link to the new stylish CSS

export default function MySkills() {
  const [inputSkill, setInputSkill] = useState('');
  const [skills, setSkills] = useState([]);

  const handleAddSkill = () => {
    if (inputSkill.trim() === '') return;
    const newSkill = {
      id: Date.now(),
      name: inputSkill.trim()
    };
    setSkills([...skills, newSkill]);
    setInputSkill('');
  };

  const handleDeleteSkill = (id) => {
    setSkills(skills.filter(skill => skill.id !== id));
  };

  return (
    <div className="myskills-container">
      <h2>🧠 My Skill Set</h2>
      <div className="input-area">
        <input
          type="text"
          value={inputSkill}
          onChange={(e) => setInputSkill(e.target.value)}
          placeholder="Add your superpower..."
        />
        <button onClick={handleAddSkill}>Add</button>
      </div>

      <ul className="skills-list">
        {skills.map(skill => (
          <li key={skill.id} className="skill-item">
            <span className="icon">⚡</span> {skill.name}
            <span className="delete" onClick={() => handleDeleteSkill(skill.id)}>❌</span>
          </li>
        ))}
      </ul>
    </div>
  );
}