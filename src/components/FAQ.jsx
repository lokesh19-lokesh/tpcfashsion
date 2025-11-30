import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import './FAQ.css';

const faqData = [
  {
    question: 'How do I apply for membership?',
    answer: 'Simply click the "Join Now" button and fill out the application form. Our team reviews applications within 48 hours.'
  },
  {
    question: 'What are the benefits of the metal card?',
    answer: 'The metal card serves as your physical pass to exclusive venues and events. It also unlocks partner perks at select luxury establishments.'
  },
  {
    question: 'Can I cancel my membership?',
    answer: 'Yes, you can cancel your membership at any time. Your benefits will continue until the end of your current billing cycle.'
  },
  {
    question: 'Is there a trial period?',
    answer: 'We do not offer a free trial, but we have a 14-day satisfaction guarantee for new members.'
  },
  {
    question: 'How can I contact support?',
    answer: 'Members have access to 24/7 support via the dashboard. Elite members also have a dedicated concierge line.'
  }
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="section faq-section">
      <div className="container">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <div className="faq-container">
          {faqData.map((item, index) => (
            <div
              className={`faq-item ${activeIndex === index ? 'active' : ''}`}
              key={index}
              onClick={() => toggleAccordion(index)}
            >
              <div className="faq-question">
                <h3>{item.question}</h3>
                <span className="faq-icon">
                  {activeIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                </span>
              </div>
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
