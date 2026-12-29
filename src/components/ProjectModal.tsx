"use client";
import React from "react";
import Image from "next/image";

export interface ProjectData {
  id: string;
  num: string;
  title: string;
  desc: string;
  fullDesc: string;
  tags: string[];
  image: string;
  client: string;
  year: string;
  role: string;
  metrics: string;
  isPoster?: boolean;
}

interface ProjectModalProps {
  project: ProjectData | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-content-card" style={{ maxWidth: "640px" }} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          ✕
        </button>

        <div className="pill-section-badge" style={{ marginBottom: "1rem" }}>
          <span className="pill-star">✦</span>
          <span>{project.isPoster ? "Promotional Poster" : "Case Study"} {project.num}</span>
        </div>

        <div
          style={{
            position: "relative",
            width: "100%",
            height: project.isPoster ? "380px" : "260px",
            borderRadius: "18px",
            overflow: "hidden",
            marginBottom: "1.25rem",
            background: project.isPoster ? "rgba(241, 245, 249, 0.85)" : "#f8fafc",
          }}
        >
          <Image
            src={project.image}
            alt={project.title}
            fill
            style={{
              objectFit: project.isPoster ? "contain" : "cover",
              objectPosition: project.isPoster ? "center" : "top center",
            }}
          />
        </div>

        <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.65rem", fontWeight: 800, color: "var(--text-main)", letterSpacing: "-0.01em" }}>
          {project.title}
        </h3>
        
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", margin: "0.75rem 0 1rem" }}>
          {project.tags.map((tag) => (
            <span className="case-tag" key={tag}>{tag}</span>
          ))}
        </div>

        <p style={{ fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: 1.6, marginBottom: "1.25rem" }}>
          {project.fullDesc}
        </p>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "0.75rem",
          background: "rgba(255, 255, 255, 0.5)",
          padding: "1rem",
          borderRadius: "14px",
          border: "1px solid rgba(255, 255, 255, 0.8)",
          marginBottom: "1.5rem"
        }}>
          <div>
            <div style={{ fontSize: "0.7rem", color: "var(--text-light)", textTransform: "uppercase", fontWeight: 700 }}>Client / Field</div>
            <div style={{ fontSize: "0.85rem", color: "var(--text-main)", fontWeight: 600 }}>{project.client}</div>
          </div>
          <div>
            <div style={{ fontSize: "0.7rem", color: "var(--text-light)", textTransform: "uppercase", fontWeight: 700 }}>Timeline</div>
            <div style={{ fontSize: "0.85rem", color: "var(--text-main)", fontWeight: 600 }}>{project.year}</div>
          </div>
          <div>
            <div style={{ fontSize: "0.7rem", color: "var(--text-light)", textTransform: "uppercase", fontWeight: 700 }}>Role</div>
            <div style={{ fontSize: "0.85rem", color: "var(--text-main)", fontWeight: 600 }}>{project.role}</div>
          </div>
          <div>
            <div style={{ fontSize: "0.7rem", color: "var(--text-light)", textTransform: "uppercase", fontWeight: 700 }}>Outcome Impact</div>
            <div style={{ fontSize: "0.85rem", color: "var(--accent-cyan)", fontWeight: 600 }}>{project.metrics}</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: "0.75rem" }}>
          <button className="btn-cyan-gradient" style={{ flex: 1, justifyContent: "center" }} onClick={onClose}>
            {project.isPoster ? "Selesai Melihat ✓" : "Explore Prototype Live ↗"}
          </button>
          <button className="btn-glass-pill" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

