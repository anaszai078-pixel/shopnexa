import React, { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ContactPage: React.FC = () => {
  const { config } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Client Order Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="pb-8 border-b border-[var(--sn-border)]">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--sn-text-muted)]">
          Client Services
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-medium mt-1">Contact Concierge</h1>
        <p className="text-sm sm:text-base text-[var(--sn-text-muted)] mt-3 max-w-2xl">
          Reach our atelier specialists for sizing guidance, private client appointments, bespoke
          corporate gifting, or commercial template inquiries.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-10 items-start">
        {/* Info Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="border border-[var(--sn-border)] bg-[var(--sn-surface)] p-7 space-y-6">
            <div className="flex items-start gap-3.5">
              <MapPin className="w-5 h-5 text-[var(--sn-accent)] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-widest text-[var(--sn-text-muted)]">
                  Flagship Showroom
                </p>
                <p className="text-sm font-medium mt-1">{config.contactAddress}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 pt-5 border-t border-[var(--sn-border)]">
              <Mail className="w-5 h-5 text-[var(--sn-accent)] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-widest text-[var(--sn-text-muted)]">
                  Direct Email
                </p>
                <p className="text-sm font-medium mt-1">{config.contactEmail}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 pt-5 border-t border-[var(--sn-border)]">
              <Phone className="w-5 h-5 text-[var(--sn-accent)] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-widest text-[var(--sn-text-muted)]">
                  Concierge Telephone
                </p>
                <p className="text-sm font-medium font-tabular mt-1">{config.contactPhone}</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 pt-5 border-t border-[var(--sn-border)]">
              <Clock className="w-5 h-5 text-[var(--sn-accent)] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-widest text-[var(--sn-text-muted)]">
                  Atelier Hours
                </p>
                <p className="text-sm font-medium mt-1">{config.studioHours}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-7 border border-[var(--sn-border)] bg-[var(--sn-surface)] p-7 sm:p-9">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle2 className="w-9 h-9 mx-auto text-[var(--sn-accent)]" />
              <h2 className="font-display text-3xl font-medium">Inquiry Received</h2>
              <p className="text-sm text-[var(--sn-text-muted)] max-w-md mx-auto">
                Thank you for contacting {config.brandName}. A dedicated concierge specialist will
                respond within one business day.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="px-6 py-3 border border-[var(--sn-border)] text-xs uppercase tracking-widest hover:border-[var(--sn-text)] cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <h2 className="font-display text-2xl font-medium pb-3 border-b border-[var(--sn-border)]">
                Send a Private Message
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[var(--sn-text-muted)] mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Julian Mercer"
                    className="w-full px-3.5 py-2.5 border border-[var(--sn-border)] bg-[var(--sn-bg)] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[var(--sn-text-muted)] mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="julian@domain.com"
                    className="w-full px-3.5 py-2.5 border border-[var(--sn-border)] bg-[var(--sn-bg)] text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[var(--sn-text-muted)] mb-1.5">
                  Inquiry Subject
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-[var(--sn-border)] bg-[var(--sn-bg)] text-sm"
                >
                  <option>Client Order Inquiry</option>
                  <option>Private Showroom Appointment</option>
                  <option>Corporate & Architectural Gifting</option>
                  <option>Product Care & Warranty</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[var(--sn-text-muted)] mb-1.5">
                  Message
                </label>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share how our concierge can assist you..."
                  className="w-full px-3.5 py-2.5 border border-[var(--sn-border)] bg-[var(--sn-bg)] text-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="px-7 py-3.5 bg-[var(--sn-surface-ink)] text-white text-xs uppercase tracking-[0.16em] font-medium hover:bg-[var(--sn-accent)] transition-colors cursor-pointer"
              >
                Submit Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
