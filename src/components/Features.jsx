import React from 'react';
import { Shield, Globe, Users, Zap, Award, CreditCard } from 'lucide-react';
import './Features.css';

const featuresData = [
  {
    icon: <Shield size={40} />,
    title: 'Secure Access',
    description: 'Top-tier security protocols ensuring your data and privacy are always protected.'
  },
  {
    icon: <Globe size={40} />,
    title: 'Global Network',
    description: 'Connect with like-minded individuals from major cities around the world.'
  },
  {
    icon: <Users size={40} />,
    title: 'Community Events',
    description: 'Exclusive invitations to private gatherings, workshops, and social mixers.'
  },
  {
    icon: <Zap size={40} />,
    title: 'Instant Perks',
    description: 'Unlock benefits immediately upon joining, with no waiting period.'
  },
  {
    icon: <Award size={40} />,
    title: 'Premium Status',
    description: 'Gain recognition and status within our partner ecosystem.'
  },
  {
    icon: <CreditCard size={40} />,
    title: 'Member Card',
    description: 'Receive a physical metal card that opens doors to exclusive venues.'
  }
];

const Features = () => {
  return (
    <section id="features" className="section features-section">
      <div className="container">
        <h2 className="section-title">Why Choose ARKS Club?</h2>
        <p className="section-subtitle">Experience the difference with our carefully curated benefits designed for the modern elite.</p>

        <div className="features-grid">
          {featuresData.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
