import React from 'react';

const Insights = () => {
  return (
    <section className="career-insight">
      <div className="insight-container">
        <div className="insight-content">
          <h2>Your Career Is Not Just About Making</h2>
          <div className="insight-text">
            <p className="insight-point">
              <span className="checkmark">✓</span>
              Discover careers that align with your values and passion
            </p>
            <p className="insight-point">
              <span className="checkmark">✓</span>
              Build skills that matter in today's job market
            </p>
          </div>
        </div>
        <div className="insight-image">
          <div className="image-container">
            <div className="image-placeholder">Profile Image</div>
          </div>
        </div>
        <div className="insight-gallery">
          <div className="gallery-item">Gallery 1</div>
          <div className="gallery-item">Gallery 2</div>
          <div className="gallery-item">Gallery 3</div>
        </div>
      </div>
    </section>
  );
};
export default Insights;