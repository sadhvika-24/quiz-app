import React from 'react';
import './NavigationPanel.css';

const NavigationPanel = ({ total, current, visited, answered, onNavigate }) => {
  return (
    <div className="navigation-panel">
      {Array.from({ length: total }, (_, i) => (
        <button
          key={i}
          onClick={() => onNavigate(i)}
          className={`nav-btn ${i === current ? 'current' : ''} ${visited[i] ? 'visited' : ''} ${answered[i] ? 'answered' : ''}`}
        >
          {i + 1}
        </button>
      ))}
    </div>
  );
};

export default NavigationPanel;
