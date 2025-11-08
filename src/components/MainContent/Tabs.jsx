import React from 'react';
import '../../styles/Tabs.css';

const Tabs = ({ activeTab, onTabChange }) => {
  const tabs = ['Todo', 'Música', 'Podcasts'];

  return (
    <div className="spotify-tabs">
      {tabs.map((tab) => (
        <button
          key={tab}
          className={`tab-button ${activeTab === tab ? 'active' : ''}`}
          onClick={() => onTabChange(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default Tabs;