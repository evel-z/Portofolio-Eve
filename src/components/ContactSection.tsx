"use client";
import { useEffect, useRef, useState, FormEvent } from "react";

export default function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: "", email: "", subject: "", service: "", message: "" });
  };

  return (
    <section id="contact" style={{ padding: "6rem 0" }} ref={ref}>
      <div className="container">
        <div className={`section-header reveal${visible ? " visible" : ""}`}>
          <div className="section-badge">Contact</div>
          <h2 className="section-title">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="section-description">
            Have a project in mind? Let&apos;s create something amazing together. I&apos;m always open to discussing new opportunities.
          </p>
        </div>

        <div className="contact-grid">
          {/* Info */}
          <div className={`reveal${visible ? " visible" : ""}`} style={{ transitionDelay: "0.1s" }}>
            <h3 className="contact-info-title">Let&apos;s Work Together</h3>
            <p className="contact-info-desc">
              I&apos;m currently available for freelance work and full-time opportunities.
              Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
            </p>

            <div className="contact-items">
              <div className="contact-item">
                <div className="contact-item-icon">📧</div>
                <div className="contact-item-content">
                  <div className="label">Email</div>
                  <div className="value">evelynda.nurita@email.com</div>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon">📱</div>
                <div className="contact-item-content">
                  <div className="label">Phone / WhatsApp</div>
                  <div className="value">+62 812-3456-7890</div>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon">📍</div>
                <div className="contact-item-content">
                  <div className="label">Location</div>
                  <div className="value">Indonesia 🇮🇩</div>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon">⏰</div>
                <div className="contact-item-content">
                  <div className="label">Status</div>
                  <div className="value" style={{ color: "#34d399" }}>✅ Available for Work</div>
                </div>
              </div>
            </div>

            <div className="social-links">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link" id="linkedin-link" aria-label="LinkedIn">
                💼
              </a>
              <a href="https://behance.net" target="_blank" rel="noopener noreferrer" className="social-link" id="behance-link" aria-label="Behance">
                🎨
              </a>
              <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" className="social-link" id="dribbble-link" aria-label="Dribbble">
                🏀
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-link" id="instagram-link" aria-label="Instagram">
                📸
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link" id="github-link" aria-label="GitHub">
                🐙
              </a>
            </div>
          </div>

          {/* Form */}
          <div className={`reveal${visible ? " visible" : ""}`} style={{ transitionDelay: "0.2s" }}>
            <form className="contact-form" onSubmit={handleSubmit} id="contact-form">
              {submitted && (
                <div style={{
                  background: "rgba(52, 211, 153, 0.15)",
                  border: "1px solid rgba(52, 211, 153, 0.4)",
                  borderRadius: "8px",
                  padding: "0.875rem 1.25rem",
                  marginBottom: "1.5rem",
                  color: "#34d399",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                }}>
                  ✅ Message sent successfully! I&apos;ll get back to you soon.
                </div>
              )}

              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="contact-name">Full Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-email">Email Address</label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-service">Service Needed</label>
                  <select
                    id="contact-service"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    required
                  >
                    <option value="">Select a service</option>
                    <option value="ui-design">UI Design</option>
                    <option value="ux-research">UX Research</option>
                    <option value="prototyping">Prototyping</option>
                    <option value="branding">Branding</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    type="text"
                    placeholder="Project Subject"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group full-width">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    placeholder="Tell me about your project..."
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="form-submit-row">
                <button type="submit" className="btn-submit" id="submit-contact-btn">
                  <span>🚀</span>
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
