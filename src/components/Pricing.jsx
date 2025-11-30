import React from 'react';
import { Check } from 'lucide-react';
import './Pricing.css';

const plans = [
  {
    name: 'Standard',
    price: '$29',
    period: '/month',
    features: ['Access to community', 'Basic event invites', 'Digital membership card', 'Monthly newsletter'],
    highlight: false
  },
  {
    name: 'Premium',
    price: '$99',
    period: '/month',
    features: ['All Standard features', 'VIP event access', 'Metal membership card', 'Priority support', 'Exclusive partner deals'],
    highlight: true
  },
  {
    name: 'Elite',
    price: '$299',
    period: '/month',
    features: ['All Premium features', 'Private concierge', 'Global lounge access', '1-on-1 networking', 'Custom metal card'],
    highlight: false
  }
];

const Pricing = () => {
  return (
    <section id="pricing" className="section pricing-section">
      <div className="container">
        <h2 className="section-title">Membership Plans</h2>
        <p className="section-subtitle">Choose the level of exclusivity that suits your lifestyle.</p>

        <div className="pricing-grid">
          {plans.map((plan, index) => (
            <div className={`pricing-card ${plan.highlight ? 'highlighted' : ''}`} key={index}>
              {plan.highlight && <div className="popular-badge">Most Popular</div>}
              <h3 className="plan-name">{plan.name}</h3>
              <div className="plan-price">
                <span className="amount">{plan.price}</span>
                <span className="period">{plan.period}</span>
              </div>
              <ul className="plan-features">
                {plan.features.map((feature, idx) => (
                  <li key={idx}>
                    <Check size={18} className="check-icon" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className={`btn ${plan.highlight ? 'btn-primary' : 'btn-secondary'}`}>
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
