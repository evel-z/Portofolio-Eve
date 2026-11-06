"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform Design",
    description:
      "A full e-commerce UI design featuring product listings, cart flow, and checkout — crafted with warm earthy tones for a premium feel.",
    tags: ["UI/UX Design", "E-Commerce", "Figma"],
    image: "/project-ecommerce.png",
    link: "#",
    figma: "#",
  },
  {
    id: 2,
    title: "Admin Dashboard",
    description:
      "A data-rich admin dashboard with real-time analytics, user management, and clean data visualizations using purple accents.",
    tags: ["Dashboard", "UI Design", "Analytics"],
    image: "/project-dashboard.png",
    link: "#",
    figma: "#",
  },
  {
    id: 3,
    title: "Health & Fitness App",
    description:
      "A mobile app design for tracking health metrics, workouts, and nutrition with an intuitive, calming teal interface.",
    tags: ["Mobile App", "Health", "UI/UX"],
    image: "/project-mobile.png",
    link: "#",
    figma: "#",
  },
];

export default function ProjectsSection() {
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
    <section id="projects" className="projects-section" style={{ padding: "6rem 0" }} ref={ref}>
      <div className="container">
        <div className={`section-header reveal${visible ? " visible" : ""}`}>
          <div className="section-badge">Portfolio</div>
          <h2 className="section-title">
            Selected <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-description">
            A collection of UI/UX work that showcases my design thinking, problem-solving skills, and visual craft.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <article
              className={`project-card reveal${visible ? " visible" : ""}`}
              key={project.id}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div className="project-img-wrapper">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={600}
                  height={400}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div className="project-overlay">
                  <div className="project-links">
                    <a href={project.link} className="project-link-btn" id={`project-view-${project.id}`}>
                      🔗 View Live
                    </a>
                    <a href={project.figma} className="project-link-btn" id={`project-figma-${project.id}`}>
                      🎨 Figma
                    </a>
                  </div>
                </div>
              </div>

              <div className="project-info">
                <div className="project-tags">
                  {project.tags.map((tag) => (
                    <span className="project-tag" key={tag}>{tag}</span>
                  ))}
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
