"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="about-section" style={{ padding: "6rem 0" }} ref={ref}>
      <div className="container">
        <div className={`section-header reveal${visible ? " visible" : ""}`}>
          <div className="section-badge">About Me</div>
          <h2 className="section-title">
            Who <span className="gradient-text">Am I?</span>
          </h2>
        </div>

        <div className="about-grid">
          {/* Image */}
          <div className={`about-image reveal${visible ? " visible" : ""}`} style={{ transitionDelay: "0.2s" }}>
            <div className="about-img-container">
              <Image
                src="/evelyn.png"
                alt="Evelynda Nurita Arvizetty"
                width={500}
                height={500}
                style={{ width: "100%", height: "500px", objectFit: "cover" }}
              />
              <div className="about-img-overlay">
                <div className="overlay-icon">🎨</div>
                <div className="overlay-text">
                  <div className="title">UI/UX Designer</div>
                  <div className="subtitle">Currently Available for Freelance</div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className={`about-content reveal${visible ? " visible" : ""}`} style={{ transitionDelay: "0.3s" }}>
            <p className="about-text">
              Hello! I&apos;m <strong>Evelynda Nurita Arvizetty</strong>, a creative and detail-oriented
              UI/UX Designer passionate about crafting seamless digital experiences. I believe great
              design is not just about making things look pretty — it&apos;s about solving real problems
              for real people.
            </p>
            <p className="about-text">
              With over 2 years of experience, I&apos;ve collaborated with clients across various
              industries to design interfaces that are both visually appealing and highly functional.
              My design process is rooted in empathy, research, and iterative refinement.
            </p>

            <div className="about-info-grid">
              <div className="info-item">
                <div className="info-label">Name</div>
                <div className="info-value">Evelynda Nurita A.</div>
              </div>
              <div className="info-item">
                <div className="info-label">Role</div>
                <div className="info-value">UI/UX Designer</div>
              </div>
              <div className="info-item">
                <div className="info-label">Experience</div>
                <div className="info-value">2+ Years</div>
              </div>
              <div className="info-item">
                <div className="info-label">Availability</div>
                <div className="info-value" style={{ color: "#34d399" }}>✅ Available</div>
              </div>
              <div className="info-item">
                <div className="info-label">Tools</div>
                <div className="info-value">Figma, Adobe XD</div>
              </div>
              <div className="info-item">
                <div className="info-label">Location</div>
                <div className="info-value">Indonesia 🇮🇩</div>
              </div>
            </div>

            <a href="/evelyn-cv.pdf" download className="btn-primary" style={{ display: "inline-flex" }} id="about-download-cv">
              <span>📄</span>
              Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
