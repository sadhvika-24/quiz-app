import React, { useState } from 'react';
import './StartPage.css';

const StartPage = ({ onStart }) => {
  const [email, setEmail] = useState('');

  const handleStart = () => {
    if (email.includes('@')) {
      onStart(email);
    } else {
      alert('Please enter a valid email address.');
    }
  };

  return (
    <div className="start-page">
      <h2>Welcome to the Quiz!</h2>
      <p>Enter your email to begin:</p>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="your@email.com"
      />
      <button onClick={handleStart}>Start Quiz</button>
    </div>
  );
};

export default StartPage;