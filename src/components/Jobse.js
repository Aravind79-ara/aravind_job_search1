import React from 'react';

const Jobse = () => {
  const jobs = [
    { title: 'Software Engineer', company: 'Tech Corp', image: '💻' },
    { title: 'Product Manager', company: 'Innovation Inc', image: '📱' },
    { title: 'UI/UX Designer', company: 'Creative Studios', image: '🎨' },
  ];

  return (
    <section className="career-recommended">
      <div className="recommended-container">
        <div className="recommended-header">
          <h2>Your Career</h2>
          <h3>Recommended For You</h3>
        </div>
        
        <div className="jobs-grid">
          {jobs.map((job, index) => (
            <div key={index} className="job-card">
              <div className="job-image">{job.image}</div>
              <h4>{job.title}</h4>
              <p>{job.company}</p>
            </div>
          ))}
        </div>

        <div className="recommended-sidebar">
          <h4>Featured Roles </h4>
          <div className="featured-job">
            <span className="job-badge"></span>
            <p>Senior Developer</p>
          </div>
          <div className="featured-job">
            <span className="job-badge"></span>
            <p>Product Lead</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Jobse;
