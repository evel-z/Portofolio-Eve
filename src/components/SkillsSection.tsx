"use client";
import { useEffect, useRef, useState } from "react";

const skillCategories = [
  {
    icon: "🎨",
    title: "Design Skills",
    skills: [
      { name: "UI Design", pct: 92 },
      { name: "UX Research", pct: 85 },
      { name: "Prototyping", pct: 88 },
      { name: "Visual Design", pct: 90 },
    ],
  },
  {
    icon: "🛠️",
    title: "Design Tools",
    skills: [
      { name: "Figma", pct: 95 },
      { name: "Adobe XD", pct: 88 },
      { name: "Adobe Illustrator", pct: 80 },
      { name: "Adobe Photoshop", pct: 78 },
    ],
  },
  {
    icon: "💡",
    title: "Soft Skills",
    skills: [
      { name: "Problem Solving", pct: 90 },
      { name: "Communication", pct: 88 },
      { name: "Teamwork", pct: 92 },
      { name: "Time Management", pct: 85 },
    ],
  },
];

const techStack = [
  { icon: "🎨", name: "Figma" },
  { icon: "🖌️", name: "Adobe XD" },
  { icon: "📐", name: "Illustrator" },
  { icon: "🖼️", name: "Photoshop" },
  { icon: "🎬", name: "After Effects" },
  { icon: "📱", name: "Protopie" },
  { icon: "🌐", name: "HTML/CSS" },
  { icon: "⚛️", name: "React Basics" },
  { icon: "📊", name: "Google Analytics" },
  { icon: "🔍", name: "Hotjar" },
  { icon: "🤝", name: "Miro" },
  { icon: "📋", name: "Notion" },
];

export default function SkillsSection() {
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
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" style={{ padding: "6rem 0" }} ref={ref}>
      <div className="container">
        {/* Skills & Expertise */}
        <div className={`section-header reveal${visible ? " visible" : ""}`}>
          <div className="section-badge">Expertise</div>
          <h2 className="section-title">
            Skills & <span className="gradient-text">Expertise</span>
          </h2>
          <p className="section-description">
            I bring a complete design toolkit — from research and wireframing to high-fidelity prototypes.
          </p>
        </div>

        <div className="skills-grid" style={{ marginBottom: "5rem" }}>
          {skillCategories.map((cat, ci) => (
            <div
              className={`skill-category reveal${visible ? " visible" : ""}`}
              key={ci}
              style={{ transitionDelay: `${ci * 0.15}s` }}
            >
              <div className="skill-category-header">
                <div className="skill-icon">{cat.icon}</div>
                <h3 className="skill-category-title">{cat.title}</h3>
              </div>
              <div className="skill-items">
                {cat.skills.map((skill) => (
                  <div className="skill-item" key={skill.name}>
                    <div className="skill-item-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-pct">{skill.pct}%</span>
                    </div>
                    <div className="skill-bar">
                      <div
                        className="skill-bar-fill"
                        style={{ width: visible ? `${skill.pct}%` : "0%", transition: "width 1.5s ease" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech Stack */}
        <div className={`section-header reveal${visible ? " visible" : ""}`} style={{ transitionDelay: "0.4s" }}>
          <div className="section-badge">Tools</div>
          <h2 className="section-title">
            Tech <span className="gradient-text">Stack</span>
          </h2>
        </div>

        <div className={`tech-grid reveal${visible ? " visible" : ""}`} style={{ transitionDelay: "0.5s" }}>
          {techStack.map((tech, i) => (
            <div className="tech-chip" key={i}>
              <span className="chip-icon">{tech.icon}</span>
              <span>{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
