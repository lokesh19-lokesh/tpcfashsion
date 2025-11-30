import React from 'react';
import './HowItWorks.css';

const steps = [
  {
    number: '01',
    title: 'Apply for Membership',
    description: 'Fill out our simple application form to get started. We review every profile to ensure a high-quality community.'
  },
  {
    number: '02',
    title: 'Get Verified',
    description: 'Our team will verify your details. Once approved, you will receive an invitation to join the platform.'
  },
  {
    number: '03',
    title: 'Access Benefits',
    description: 'Log in to your dashboard, explore exclusive offers, and start connecting with other members immediately.'
  }
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="section how-it-works-section">
      <div className="container">
        <h2 className="section-title">How It Works</h2>
        <p className="section-subtitle">Joining ARKS Club is a seamless process designed to get you started quickly.</p>

        <div className="steps-container">
          {steps.map((step, index) => (
            <div className="step-card" key={index}>
              <div className="step-number">{step.number}</div>
              <h3 className="step-title">{step.title}</h3>
              <p className="step-description">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
