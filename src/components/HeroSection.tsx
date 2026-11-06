"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section id="home" className="hero" ref={sectionRef}>
      <div className="container">
        <div className="hero-content">
          {/* Text */}
          <div className="hero-text">
            <div className="greeting">
              <span>👋</span>
              <span>Welcome to my portfolio</span>
            </div>

            <h1>
              Hi, I&apos;m{" "}
              <span className="name-gradient">Evelyn</span>
            </h1>

            <p className="subtitle">
              I&apos;m a <span>UI/UX Designer</span>
            </p>

            <p className="description">
              Evelynda Nurita Arvizetty — a passionate UI/UX Designer dedicated to crafting
              beautiful, intuitive, and user-centered digital experiences that leave a lasting impression.
            </p>

            <div className="hero-buttons">
              <a href="/evelyn-cv.pdf" download className="btn-primary" id="download-cv-btn">
                <span>📄</span>
                Download CV
              </a>
              <a
                href="#projects"
                className="btn-secondary"
                id="view-projects-btn"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span>🎨</span>
                View Projects
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="hero-image-wrapper">
            <div className="hero-image-container">
              <div className="hero-image-bg" />
              <Image
                src="/evelyn.png"
                alt="Evelynda Nurita Arvizetty - UI/UX Designer"
                fill
                className="hero-img"
                priority
                style={{ objectFit: "cover", borderRadius: "24px" }}
              />
            </div>

            <div className="floating-card floating-card-1">
              <div className="card-label">Experience</div>
              <div className="card-value">2+ Years</div>
            </div>

            <div className="floating-card floating-card-2">
              <div className="card-label">Projects Done</div>
              <div className="card-value">50+ Projects</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
