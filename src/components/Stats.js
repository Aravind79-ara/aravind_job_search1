import React from 'react';

const Stats = () => {
  const stats = [
    { value: '154K', label: 'Job Offers', color: '#FF9F43' },
    { value: '20K', label: 'Active Jobs', color: '#5F27CD' },
    { value: '154K', label: 'Members', color: '#00D2D3' }
  ];

  return (
    <section className="stats">
      <div className="stats-container">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: stat.color }}></div>
            <h3>{stat.value}</h3>
            <p>{stat.label}</p>
            <div className="stat-arrow">↗</div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;