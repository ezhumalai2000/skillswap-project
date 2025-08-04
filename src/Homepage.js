import React from 'react';
import './Homepage.css';

function Homepage() {
  return (
    <div className="homepage">
      <section className="hero">
        <h1>Welcome to SkillSwap</h1>
        <p>Find the right people to learn and grow with.</p>
      </section>

      <section className="features">
        <div className="feature-card">
          <h2>Explore Skills</h2>
          <p>Browse profiles and learn something new from someone nearby.</p>
        </div>
        <div className="feature-card">
          <h2>Request Help</h2>
          <p>Need guidance? Send a request and connect instantly.</p>
        </div>
        <div className="feature-card">
          <h2>Share Your Talent</h2>
          <p>Offer your own skills to help others grow.</p>
        </div>
      </section>
    </div>
  );
}

export default Homepage;