import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <h2 className="section-title">Get in Touch</h2>
        <p className="section-subtitle">Have questions? Reach out to our team.</p>

        <div className="contact-wrapper">
          <div className="contact-info">
            <div className="info-item">
              <Mail className="info-icon" size={24} />
              <div>
                <h3>Email Us</h3>
                <p>membership@dadscooter.com</p>
              </div>
            </div>
            <div className="info-item">
              <Phone className="info-icon" size={24} />
              <div>
                <h3>Call Us</h3>
                <p>+91 96767 15607</p>
                <p>+91 89196 19833</p>
              </div>
            </div>
            <div className="info-item">
              <MapPin className="info-icon" size={24} />
              <div>
                <h3>Visit Us</h3>
                <p>Flat no: 501, Vasuki Chandini Jewel,<br />Cyber Hills Colony, VIP Hills,<br />Silicon Valley, Madhapur,<br />Hyderabad, Telangana 500081</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input type="text" placeholder="Your Name" required />
            </div>
            <div className="form-group">
              <input type="email" placeholder="Your Email" required />
            </div>
            <div className="form-group">
              <textarea placeholder="Your Message" rows="5" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
