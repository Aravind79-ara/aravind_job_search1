import React from 'react';

const Spendings = () => {
  const items = [
    { label: 'Career development and skill', percentage: 45 },
    { label: 'Work-life balance and flexibility', percentage: 60 },
    { label: 'Competitive salary', percentage: 75 },
    { label: 'Growth opportunities', percentage: 85 },
    { label: 'Company culture', percentage: 70 }
  ];

  return (
    <section className="career-spending">
      <div className="spending-container">
        <h2>Many People Spend Their Lives</h2>
        <div className="spending-content">
          <div className="spending-bars">
            {items.map((item, index) => (
              <div key={index} className="bar-item">
                <label>{item.label}</label>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
          <div className="spending-images">
            <div className="image-card image-card-1">
              <div className="image-placeholder">Image 1</div>
            </div>
            <div className="image-card image-card-2">
              <div className="image-placeholder">Image 2</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Spendings;
