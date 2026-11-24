import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  AlertCircle,
  Info,
  Compass,
} from 'lucide-react';
import { Button } from '../components/Button';
import './Contact.css';

export const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!subject.trim() || subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject for your inquiry.';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="contact-page">
      <section className="contact-header">
        <div className="restaurant-container">
          <div className="max-w-2xl">
            <div className="caption-type text-[#FBBF24] font-semibold mb-2">
              Get in Touch · Hospitality &amp; Inquiries
            </div>
            <h1 className="heading-h1 text-[#FFF7ED] mb-3">Contact Us</h1>
            <p className="text-[15px] leading-[1.65] text-[#FFF7ED]/85">
              Have a question about group orders, feast packages, or dietary accommodations? Send us a message below.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="restaurant-container">
          <div className="mb-8 p-4 rounded-[8px] bg-[#FFFFFF] border border-[#FED7AA] flex items-start gap-3">
            <Info className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" />
            <div className="text-[13.5px] text-[#292524]">
              <strong>Placeholder Contact Information:</strong> Address, phone number, email address, and map coordinates shown below are clearly labeled sample placeholders until actual restaurant details are supplied.
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="contact-card space-y-5">
                <h2 className="heading-h3 text-[#292524]">
                  Restaurant Contact Details
                </h2>

                <div className="space-y-4 text-[14px]">
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-[8px] bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin className="w-4 h-4 text-[#F97316]" />
                    </div>
                    <div>
                      <div className="font-semibold text-[#292524]">
                        Restaurant Address (Placeholder)
                      </div>
                      <p className="text-[#57534E] text-[13.5px]">
                        [Sample Address Placeholder: Suite 100, Culinary District — Replace with actual street address &amp; city]
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-[8px] bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center shrink-0 mt-0.5">
                      <Phone className="w-4 h-4 text-[#F97316]" />
                    </div>
                    <div>
                      <div className="font-semibold text-[#292524]">
                        Phone Number (Placeholder)
                      </div>
                      <p className="text-[#57534E] text-[13.5px]">
                        [Sample Phone Placeholder: +91 00000 00000]
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-[8px] bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center shrink-0 mt-0.5">
                      <Mail className="w-4 h-4 text-[#F97316]" />
                    </div>
                    <div>
                      <div className="font-semibold text-[#292524]">
                        Email Address (Placeholder)
                      </div>
                      <p className="text-[#57534E] text-[13.5px]">
                        [Sample Email Placeholder: orders@biryanitrans.example.com]
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-[8px] bg-[#FFF7ED] border border-[#FED7AA] flex items-center justify-center shrink-0 mt-0.5">
                      <Clock className="w-4 h-4 text-[#F97316]" />
                    </div>
                    <div>
                      <div className="font-semibold text-[#292524]">
                        Opening Hours
                      </div>
                      <p className="text-[#57534E] text-[13.5px]">
                        Mon – Thu: 11:00 AM – 10:30 PM
                        <br />
                        Fri – Sun: 11:00 AM – 11:30 PM
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#FED7AA]">
                  <div className="text-[13px] font-semibold text-[#292524] mb-2.5">
                    Follow biryanitrans (Sample Links)
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['Instagram', 'Facebook', 'TripAdvisor', 'Culinary Journal'].map(
                      (network) => (
                        <a
                          key={network}
                          href={`#${network.toLowerCase()}`}
                          onClick={(e) => e.preventDefault()}
                          className="px-3 py-1.5 rounded-[6px] bg-[#FFF7ED] border border-[#FED7AA] hover:bg-[#FFEDD5] text-[#292524] text-[12px] font-semibold transition-colors"
                        >
                          {network}
                        </a>
                      )
                    )}
                  </div>
                </div>
              </div>

              <div className="bg-[#FFFFFF] border border-[#FED7AA] rounded-[10px] shadow-xs p-6">
                <div className="flex items-center gap-2 text-[#292524] font-semibold text-[14px] mb-2">
                  <Compass className="w-4 h-4 text-[#F97316]" />
                  <span>Google Maps Location Placeholder</span>
                </div>
                <p className="text-[13px] text-[#57534E] mb-4">
                  An interactive map embed and live “Get Directions” link will appear here once a real physical restaurant address is configured.
                </p>
                <div className="aspect-[16/9] rounded-[8px] border border-dashed border-[#F97316]/60 bg-[#FFF7ED] flex flex-col items-center justify-center p-6 text-center">
                  <MapPin className="w-7 h-7 text-[#DC2626] mb-2" />
                  <span className="text-[13px] font-semibold text-[#292524]">
                    biryanitrans — Map Embed Placeholder
                  </span>
                  <span className="text-[12px] text-[#57534E] mt-1">
                    Awaiting real restaurant street coordinates
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 contact-card">
              <h2 className="heading-h3 text-[#292524] mb-2">
                Send Us a Message
              </h2>
              <p className="text-secondary-copy mb-6">
                Fill out the form below for general questions, group party requests, or feedback.
              </p>

              {submitted && (
                <div
                  role="alert"
                  className="mb-6 p-5 rounded-[10px] bg-[#16A34A]/10 border border-[#16A34A]/40 text-[#292524]"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[15px] font-bold text-[#16A34A] mb-1">
                        Demo Inquiry Received
                      </div>
                      <p className="text-[13.5px] text-[#292524]">
                        Thank you for reaching out! Your message has been validated on the frontend as part of this customer-facing demonstration.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block form-label-type mb-1.5">
                      Your Name <span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors({ ...errors, name: '' });
                        setSubmitted(false);
                      }}
                      placeholder="Full Name"
                      className={`contact-input ${errors.name ? 'error' : ''}`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-[12px] text-[#DC2626] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block form-label-type mb-1.5">
                      Email Address <span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors({ ...errors, email: '' });
                        setSubmitted(false);
                      }}
                      placeholder="you@example.com"
                      className={`contact-input ${errors.email ? 'error' : ''}`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-[12px] text-[#DC2626] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block form-label-type mb-1.5">
                    Subject <span className="text-[#DC2626]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => {
                      setSubject(e.target.value);
                      if (errors.subject) setErrors({ ...errors, subject: '' });
                      setSubmitted(false);
                    }}
                    placeholder="e.g. Group Feast Inquiry / Dietary Question"
                    className={`contact-input ${errors.subject ? 'error' : ''}`}
                  />
                  {errors.subject && (
                    <p className="mt-1 text-[12px] text-[#DC2626] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block form-label-type mb-1.5">
                    Message <span className="text-[#DC2626]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors({ ...errors, message: '' });
                      setSubmitted(false);
                    }}
                    placeholder="How can our hospitality team assist you?"
                    className={`contact-input ${errors.message ? 'error' : ''}`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-[12px] text-[#DC2626] flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <Button type="submit" variant="primary" size="lg">
                  <Send className="w-4 h-4" />
                  <span>Send Inquiry (Demo)</span>
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
