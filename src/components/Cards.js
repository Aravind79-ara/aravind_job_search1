 import React,{useState} from "react";
 const Cards = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = ['Career', 'Peace', 'More time', 'Professional', 'Branding'];
  
  const content = [
    {
      title: 'Your Career Is Not Just About Making',
      description: 'Your career journey is more than just earning money. It\'s about personal growth, fulfillment, and making a meaningful impact in your field.',
      cards: [
        { title: 'Career Growth', description: 'Professional journey and advancement' },
        { title: 'Work-Life Balance', description: 'Maintaining healthy work routines' },
        { title: 'Job Satisfaction', description: 'Finding fulfillment in your role' }
      ]
    }
  ];

  return (
    <section className="career-not-making">
      <div className="making-container">
        <h2>{content[0].title}</h2>
        <div className="tabs">
          {tabs.map((tab, index) => (
            <button 
              key={index}
              className={`tab-btn ${activeTab === index ? 'active' : ''}`}
              onClick={() => setActiveTab(index)}
            >
              {tab}
            </button>
          ))}
        </div>
        
        <div className="cards-grid">
          {content[0].cards.map((card, index) => (
            <div key={index} className="career-card">
              <div className="card-icon">📊</div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <button className="card-btn">Learn More</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cards;