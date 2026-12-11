import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Globe,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { siteContent } from '../data/siteContent';
import './Contact.css';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export const Contact: React.FC = () => {
  const { contact } = siteContent;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [supportArea, setSupportArea] = useState('General Administrative Support');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 15) {
      next.message = 'Please share a brief note about your task or role (at least 15 characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
    }
  };

  return (
    <section id="contact" className="section section--blush">
      <div className="container contact__grid">
        <div className="contact__info">
          <span className="eyebrow">{contact.eyebrow}</span>
          <h2 className="section-title">{contact.title}</h2>
          <p className="section-subtitle">{contact.subtitle}</p>

          <div className="contact__availability card">
            <strong>Availability Statement</strong>
            <p>{contact.availabilityStatement}</p>
          </div>

          <div className="contact__details">
            <div className="contact__detail-item card">
              <span className="contact__icon" aria-hidden="true">
                <Mail size={18} />
              </span>
              <div>
                <small>Email Address</small>
                <strong>
                  {contact.emailIsPlaceholder
                    ? `${contact.emailPlaceholder} (Update in src/data/siteContent.ts)`
                    : contact.emailPlaceholder}
                </strong>
              </div>
            </div>

            <div className="contact__detail-item card">
              <span className="contact__icon" aria-hidden="true">
                <Linkedin size={18} />
              </span>
              <div>
                <small>LinkedIn Profile</small>
                {contact.linkedinUrl ? (
                  <a href={contact.linkedinUrl} target="_blank" rel="noopener noreferrer">
                    <strong>View LinkedIn Profile</strong>
                  </a>
                ) : (
                  <strong>{contact.linkedinLabel}</strong>
                )}
              </div>
            </div>

            <div className="contact__detail-meta">
              <span>
                <Globe size={15} /> {contact.locationNote}
              </span>
              <span>
                <Clock size={15} /> {contact.responseTimeNote}
              </span>
            </div>
          </div>
        </div>

        <div className="contact__form-wrap card">
          <h3>Send a Message</h3>
          <p className="contact__form-sub">
            Share the administrative or operational support you are looking for.
          </p>

          {submitted && (
            <div className="contact__success" role="status">
              <CheckCircle2 size={18} aria-hidden="true" />
              <div>
                <strong>Message validated!</strong>
                <p>
                  Thank you for reaching out. Note: Connect this static portfolio form to your
                  preferred form handler (e.g., Formspree or Web3Forms) before live deployment.
                </p>
              </div>
            </div>
          )}

          <form className="contact__form" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="contact-name">Your Name</label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                required
              />
              {errors.name && (
                <span id="contact-name-error" className="form-error">
                  {errors.name}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Email Address</label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                required
              />
              {errors.email && (
                <span id="contact-email-error" className="form-error">
                  {errors.email}
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-area">Area of Support</label>
              <select
                id="contact-area"
                value={supportArea}
                onChange={(e) => setSupportArea(e.target.value)}
              >
                <option value="General Administrative Support">General Administrative Support</option>
                <option value="Email Management">Email Management</option>
                <option value="Data Entry & Spreadsheets">Data Entry &amp; Spreadsheets</option>
                <option value="Appointment Scheduling & CRM">Appointment Scheduling &amp; CRM</option>
                <option value="Customer Support Assistant">Customer Support Assistant</option>
                <option value="E-commerce Administrative Support">
                  E-commerce Administrative Support
                </option>
                <option value="Entry-Level VA Role Inquiry">Entry-Level VA Role Inquiry</option>
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">How Can I Help?</label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me briefly about your business, daily tasks, or role requirements..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                required
              />
              {errors.message && (
                <span id="contact-message-error" className="form-error">
                  {errors.message}
                </span>
              )}
            </div>

            <button type="submit" className="btn btn--primary contact__submit">
              <Send size={16} />
              Send Inquiry
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
