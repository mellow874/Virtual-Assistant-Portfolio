import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { portfolioReferenceUrl } from '../data/education';
import { siteContent } from '../data/siteContent';
import { PageHeroBanner } from './DecorativeElements';
import './Contact.css';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

// Optional Formspree/Web3Forms endpoint. Keep empty until connected so the UI never pretends delivery.
const FORM_ENDPOINT = '';

export const Contact: React.FC = () => {
  const { contact } = siteContent;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'validated-local' | 'sent' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 3) {
      next.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (message.trim().length < 15) {
      next.message = 'Please share a brief note about your task or role (at least 15 characters).';
    }
    return next;
  };

  const buildMailtoHref = () => {
    const mailSubject = encodeURIComponent(subject.trim() || 'Virtual Assistant Inquiry');
    const mailBody = encodeURIComponent(
      `Hello Felicity,\n\nName: ${name.trim()}\nReply Email: ${email.trim()}\n\n${message.trim()}`,
    );
    return `mailto:${contact.emailPlaceholder}?subject=${mailSubject}&body=${mailBody}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setErrorMessage('');

    if (Object.keys(validationErrors).length > 0) {
      setStatus('error');
      setErrorMessage('Please review the highlighted fields before submitting.');
      return;
    }

    if (!FORM_ENDPOINT) {
      setStatus('validated-local');
      return;
    }

    try {
      setStatus('submitting');
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setStatus('sent');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch {
      setStatus('error');
      setErrorMessage('Unable to send right now. Please try emailing directly instead.');
    }
  };

  return (
    <div className="subpage">
      <PageHeroBanner
        eyebrow="Get in Touch"
        badge="Open to Remote & Entry-Level VA Roles"
        title="Let's Support Your Daily Operations"
        subtitle="If you are looking for a reliable, organised entry-level General Virtual Assistant to assist with administration, customer support, data entry or digital organisation, I would welcome a conversation."
      />

      <section className="section subpage-band--blush">
        <div className="container contact__grid">
          <div className="contact__info">
            <span className="eyebrow">Contact Felicity Mncube</span>
            <h2 className="section-title">Welcoming Remote &amp; International Opportunities</h2>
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
                  <a href={`mailto:${contact.emailPlaceholder}`}>
                    <strong>{contact.emailPlaceholder}</strong>
                  </a>
                </div>
              </div>

              <div className="contact__detail-item card">
                <span className="contact__icon" aria-hidden="true">
                  <Linkedin size={18} />
                </span>
                <div>
                  <small>LinkedIn Profile</small>
                  <a href={contact.linkedinUrl} target="_blank" rel="noopener noreferrer">
                    <strong>{contact.linkedinLabel}</strong>
                  </a>
                </div>
              </div>

              <div className="contact__detail-item card">
                <span className="contact__icon" aria-hidden="true">
                  <ExternalLink size={18} />
                </span>
                <div>
                  <small>Existing Portfolio Reference</small>
                  <a href={portfolioReferenceUrl} target="_blank" rel="noopener noreferrer">
                    <strong>View Software Developer Portfolio</strong>
                  </a>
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
              Share the administrative, customer support or operational tasks you need help with.
            </p>

            {status === 'validated-local' && (
              <div className="contact__notice" role="status">
                <CheckCircle2 size={18} aria-hidden="true" />
                <div>
                  <strong>Form validated — send via your email app</strong>
                  <p>
                    No automated form backend is connected on this static site yet. Click below to
                    open your pre-filled message in your email app addressed to{' '}
                    <strong>{contact.emailPlaceholder}</strong>.
                  </p>
                  <a href={buildMailtoHref()} className="btn btn--rose btn--sm contact__mailto-btn">
                    <Mail size={15} />
                    Open in Email App
                  </a>
                </div>
              </div>
            )}

            {status === 'sent' && (
              <div className="contact__success" role="status">
                <CheckCircle2 size={18} aria-hidden="true" />
                <div>
                  <strong>Message sent!</strong>
                  <p>Thank you for reaching out. I will respond as soon as possible.</p>
                </div>
              </div>
            )}

            {status === 'error' && errorMessage && (
              <div className="contact__error-banner" role="alert">
                <AlertCircle size={18} aria-hidden="true" />
                <p>{errorMessage}</p>
              </div>
            )}

            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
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
                <label htmlFor="contact-subject">Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Entry-Level General VA Role / Admin Support Inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  required
                />
                {errors.subject && (
                  <span id="contact-subject-error" className="form-error">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me briefly about your business, daily tasks or role requirements..."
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

              <button
                type="submit"
                className="btn btn--primary contact__submit"
                disabled={status === 'submitting'}
              >
                <Send size={16} />
                {status === 'submitting' ? 'Sending...' : 'Submit Message'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};
