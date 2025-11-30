import React from 'react';
import './Testimonials.css';

const testimonials = [
  {
    quote: "Joining DadScooter was the best investment for my professional network. The quality of connections is unmatched.",
    name: "Sarah Jenkins",
    role: "Tech Entrepreneur"
  },
  {
    quote: "The exclusive events are truly world-class. I've met partners here that transformed my business.",
    name: "Michael Chen",
    role: "Venture Capitalist"
  },
  {
    quote: "A premium experience from day one. The concierge service alone is worth the membership.",
    name: "Elena Rodriguez",
    role: "Fashion Designer"
  }
];

const Testimonials = () => {
  return (
    <section className="section testimonials-section">
      <div className="container">
        <h2 className="section-title">What Members Say</h2>
        <div className="testimonials-grid">
          {testimonials.map((item, index) => (
            <div className="testimonial-card" key={index}>
              <p className="testimonial-quote">"{item.quote}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">
                  {item.name.charAt(0)}
                </div>
                <div className="author-info">
                  <h4>{item.name}</h4>
                  <span>{item.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
