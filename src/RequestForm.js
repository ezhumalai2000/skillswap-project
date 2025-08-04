import React from 'react';
import { useParams } from 'react-router-dom';
import './RequestForm.css';

function RequestForm() {
  const { name } = useParams(); // Get person's name from URL

  return (
    <div className="request-container">
      <h2>Request {name}</h2>
      <form>
        <label>Your Name:</label>
        <input type="text" placeholder="Enter your name" />

        <label>Your Message:</label>
        <textarea rows="4" placeholder="Write your message here" />

        <button type="submit">Send Request</button>
      </form>
    </div>
  );
}

export default RequestForm;