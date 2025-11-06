import React from 'react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1>The Journey To A Fulfilling Career</h1>
          <p>Discover your path to success with our comprehensive career guidance and job opportunities across industries.</p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Get Started</button>
            <button className="btn btn-secondary">Learn More</button>
          </div>
          <div className="hero-avatars">
            <div className="avatars-group">
              <div className="avatar-circle">W</div>
              <div className="avatar-circle">M</div>
              <div className="avatar-circle">C</div>
            </div>
            <p className="avatar-text">15.6k+ Members are exploring opportunities</p>
          </div>
        </div>
        <div className="hero-image">
          <div className="hero-card">
            <div className="hero-card-content">
              <span className="badge">👤</span>
              <p className="card-title">Aravind</p>
              <p className="card-subtitle">UI/UX Designer</p>
              <div className="rating"> 4.8</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;