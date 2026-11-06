"use client";
import React, { useState, FormEvent } from "react";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "UI/UX Design",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        onClose();
        setFormData({ name: "", email: "", projectType: "UI/UX Design", message: "" });
      }, 2000);
    }, 800);
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-content-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          ✕
        </button>

        <div className="pill-section-badge" style={{ marginBottom: "1rem" }}>
          <span className="pill-star">✦</span>
          <span>Initiate Collaboration</span>
        </div>

        <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", fontWeight: 800, color: "var(--text-main)", letterSpacing: "-0.01em" }}>
          Let&apos;s Build Together
        </h3>
        <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginTop: "0.25rem", lineHeight: 1.5 }}>
          Share your vision, project ideas, or freelance inquiries. I&apos;ll respond within 24 hours.
        </p>

        {isSubmitted ? (
          <div className="alert-success" style={{ marginTop: "1.5rem" }}>
            ✨ Message transmitted successfully! I will reach out shortly.
          </div>
        ) : (
          <form className="modal-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="modal-name">Your Name</label>
              <input
                id="modal-name"
                type="text"
                required
                placeholder="e.g. Alex Morgan"
                className="form-input"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="modal-email">Email Address</label>
              <input
                id="modal-email"
                type="email"
                required
                placeholder="alex@company.com"
                className="form-input"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="modal-type">Service Interest</label>
              <select
                id="modal-type"
                className="form-input"
                value={formData.projectType}
                onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                style={{ cursor: "pointer" }}
              >
                <option value="UI/UX Design">UI/UX Interface & App Design</option>
                <option value="Web Design & Systems">Futuristic Web Design & Design Systems</option>
                <option value="Design Systems">Design System Architecture</option>
                <option value="Interaction Prototyping">High-Fidelity Interaction Prototyping</option>
                <option value="Consultation">Design Advisory & Consultation</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="modal-msg">Project Summary</label>
              <textarea
                id="modal-msg"
                required
                placeholder="Tell me about your product, timeline, and goals..."
                className="form-textarea"
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              />
            </div>

            <button
              type="submit"
              className="btn-cyan-gradient"
              style={{ width: "100%", justifyContent: "center", marginTop: "0.5rem" }}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Transmitting..." : "Send Message →"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

