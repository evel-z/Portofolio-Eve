"use client";
import { useEffect, useRef, useState } from "react";

const educationData = [
  {
    year: "2022 – Present",
    degree: "Bachelor of Informatics Engineering",
    school: "Universitas XYZ, Indonesia",
    gpa: "GPA: 3.85/4.00",
  },
  {
    year: "2019 – 2022",
    degree: "Science Major",
    school: "SMA Negeri 1 Kota ABC",
    gpa: "Graduated with Honors",
  },
  {
    year: "2016 – 2019",
    degree: "Junior High School",
    school: "SMP Negeri 1 Kota ABC",
    gpa: "Best Graduate Award",
  },
];

export default function EducationSection() {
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
    <section id="education" style={{ padding: "6rem 0", background: "linear-gradient(180deg, transparent, rgba(6,182,212,0.02), transparent)" }} ref={ref}>
      <div className="container">
        <div className={`section-header reveal${visible ? " visible" : ""}`}>
          <div className="section-badge">Education</div>
          <h2 className="section-title">
            My <span className="gradient-text">Education</span>
          </h2>
          <p className="section-description">
            My academic journey that shaped my analytical thinking and creative problem-solving approach.
          </p>
        </div>

        <div className="education-timeline">
          {educationData.map((edu, i) => (
            <div
              className={`edu-item reveal${visible ? " visible" : ""}`}
              key={i}
              style={{ transitionDelay: `${i * 0.2}s` }}
            >
              {i % 2 === 0 ? (
                <>
                  <div className="edu-card">
                    <div className="edu-year">{edu.year}</div>
                    <div className="edu-degree">{edu.degree}</div>
                    <div className="edu-school">{edu.school}</div>
                    <div style={{ marginTop: "0.5rem", fontSize: "0.8rem", color: "#a78bfa", fontWeight: 600 }}>
                      {edu.gpa}
                    </div>
                  </div>
                  <div className="edu-dot" />
                  <div className="edu-placeholder" />
                </>
              ) : (
                <>
                  <div className="edu-placeholder" />
                  <div className="edu-dot" />
                  <div className="edu-card">
                    <div className="edu-year">{edu.year}</div>
                    <div className="edu-degree">{edu.degree}</div>
                    <div className="edu-school">{edu.school}</div>
                    <div style={{ marginTop: "0.5rem", fontSize: "0.8rem", color: "#a78bfa", fontWeight: 600 }}>
                      {edu.gpa}
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
