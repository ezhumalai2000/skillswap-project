import React from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';

import Home from './Homepage';
import Explore from './Explore';
import MySkills from './MySkills';
import Profile from './Profile';
import RequestForm from './RequestForm';

function App() {
  return (
    <BrowserRouter>
      {/* Navigation bar */}
      <div style={{
        backgroundColor: "#0099ff",
        padding: "1rem",
        display: "flex",
        justifyContent: "center",
        gap: "2rem"
      }}>
        <NavLink
          to="/"
          style={({ isActive }) => ({
            color: isActive ? "#ffcc00" : "white",
            fontWeight: "bold",
            textDecoration: "none"
          })}
        >
          Home
        </NavLink>
        <NavLink
          to="/explore"
          style={({ isActive }) => ({
            color: isActive ? "#ffcc00" : "white",
            fontWeight: "bold",
            textDecoration: "none"
          })}
        >
          Explore
        </NavLink>
        <NavLink
          to="/myskills"
          style={({ isActive }) => ({
            color: isActive ? "#ffcc00" : "white",
            fontWeight: "bold",
            textDecoration: "none"
          })}
        >
          My Skills
        </NavLink>
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/myskills" element={<MySkills />} />
        <Route path="/profile/:name" element={<Profile />} />
        <Route path="/request" element={<RequestForm />} />
        <Route path="/request/:name" element={<RequestForm />} />
        <Route path="*" element={<div style={{ padding: "2rem", textAlign: "center" }}>404 - Page Not Found</div>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;