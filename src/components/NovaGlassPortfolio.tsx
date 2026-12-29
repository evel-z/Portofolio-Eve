"use client";
import React, { useState } from "react";
import Image from "next/image";
import {
  BrandLogoIcon,
  HoloCubeSvg,
  LiquidGlassSculptureSvg,
  QrCodeSvg,
  FigmaLogo,
  WebflowLogo,
  FramerLogo,
  ReactLogo,
  NextLogo,
  TailwindLogo,
  ThreeLogo,
  GsapLogo,
  TypeScriptLogo,
} from "./NovaGlassIcons";
import PillNavbar from "./PillNavbar";
import ContactModal from "./ContactModal";
import ProjectModal, { ProjectData } from "./ProjectModal";

const caseStudiesData: ProjectData[] = [
  {
    id: "ecommerce-kimora",
    num: "01",
    title: "Kimora E-Commerce",
    desc: "Landing page website e-commerce modern untuk brand makanan & minuman.",
    fullDesc:
      "Desain antarmuka landing page website e-commerce untuk Kimora (Kimpul Modern Rasa). Menampilkan katalog menu favorit, signature drinks, visualisasi produk berkualitas tinggi, dan alur pemesanan yang responsif serta estetis.",
    tags: ["UI/UX Design", "E-Commerce", "Web Design"],
    image: "/case-study-ecommerce.jpg",
    client: "Kimora Food & Drink",
    year: "2025",
    role: "UI/UX Designer",
    metrics: "+65% Conversion Rate",
  },
  {
    id: "admin-dashboard",
    num: "02",
    title: "Admin Operations Dashboard",
    desc: "Dashboard admin overview untuk analitik statistik kunjungan harian & pesanan.",
    fullDesc:
      "Sistem dashboard admin modern dengan antarmuka bersih dan terstruktur. Dilengkapi fitur statistik kunjungan harian, pemantauan pesanan terakhir, rekap invoice, pelacakan server cost, serta manajemen to-do list operasional.",
    tags: ["UI/UX Design", "Dashboard Admin", "Analytics"],
    image: "/case-study-admin.jpg",
    client: "Operational SaaS",
    year: "2025",
    role: "UI/UX Designer",
    metrics: "+48% Workflow Efficiency",
  },
  {
    id: "sales-dashboard",
    num: "03",
    title: "ReyyStore Sales Dashboard",
    desc: "Dashboard pencatatan penjualan dan laporan arus kas keuangan modern.",
    fullDesc:
      "Aplikasi dashboard pencatatan keuangan dan penjualan ReyyStore. Menghadirkan visualisasi metrik average order value, total order, keuntungan bersih, dana darurat, grafik sales overtime interaktif, dan rekapitulasi data pesanan terkini.",
    tags: ["UI/UX Design", "Dashboard Penjualan", "Fintech"],
    image: "/case-study-sales.jpg",
    client: "ReyyStore Retail",
    year: "2026",
    role: "UI/UX Designer",
    metrics: "100% Real-Time Tracking",
  },
];

const posterWorksData: ProjectData[] = [
  {
    id: "poster-rvstore",
    num: "04",
    title: "RV Store Digital Produk",
    desc: "Poster promosi layanan produk digital seperti landing page, e-commerce, hingga web app.",
    fullDesc:
      "Desain poster promosi untuk RV Store dengan gaya visual modern bernuansa gelap ungu dan elemen grid futuristik. Menampilkan daftar produk digital unggulan mulai dari Landing Page, Digital Wedding Invitation, Company Profile, E-Commerce, Information System, Custom Web App, hingga Website Care.",
    tags: ["Poster Design", "Branding", "Social Media"],
    image: "/poster-rvstore.jpg",
    client: "RV Store",
    year: "2026",
    role: "Creative Designer",
    metrics: "Promotional Campaign",
    isPoster: true,
  },
  {
    id: "poster-finance-tracker",
    num: "05",
    title: "Finance Tracker Template",
    desc: "Poster promosi template pencatatan keuangan dengan highlight promo & fitur unggulan.",
    fullDesc:
      "Desain poster promosi bernuansa pastel pink yang clean dan eye-catching untuk produk Finance Tracker Template. Menampilkan mockup laptop, layanan utama (Toko Mandiri POS, Wedding Planner, Tabungan Couple, Keuangan Pribadi), daftar fitur unggulan, serta call-to-action promo diskon 34% dan QR code.",
    tags: ["Poster Design", "Product Promo", "Creative"],
    image: "/poster-finance-tracker.jpg",
    client: "RV Store",
    year: "2026",
    role: "Creative Designer",
    metrics: "34% Discount Campaign",
    isPoster: true,
  },
  {
    id: "poster-kantong-penyelamat",
    num: "06",
    title: "Kantong Kecil Penyelamat",
    desc: "Poster edukasi kampanye Bela Negara bertema kesiagaan P3K sehari-hari.",
    fullDesc:
      "Desain poster kampanye edukatif berjudul \"Kantong Kecil Penyelamat\" dalam rangka tugas Bela Negara. Memadukan palet warna pastel hijau dan merah muda dengan tipografi editorial yang ramah serta ilustrasi kotak P3K untuk mengajak audiens membiasakan kesiagaan kecil.",
    tags: ["Poster Design", "Campaign", "Editorial"],
    image: "/poster-kantong-penyelamat.jpg",
    client: "Bela Negara • UPN Jatim",
    year: "2025",
    role: "Creative Designer",
    metrics: "Educational Campaign",
    isPoster: true,
  },
];

const skillsData = [
  { name: "UI / UX Design", pct: 95 },
  { name: "Interaction Design", pct: 90 },
  { name: "Web Design", pct: 88 },
  { name: "Prototyping", pct: 92 },
  { name: "Design Systems", pct: 90 },
  { name: "User Research", pct: 85 },
];

const techStackData = [
  { name: "Figma", icon: <FigmaLogo /> },
  { name: "Webflow", icon: <WebflowLogo /> },
  { name: "Framer", icon: <FramerLogo /> },
  { name: "React", icon: <ReactLogo /> },
  { name: "Next.js", icon: <NextLogo /> },
  { name: "Tailwind", icon: <TailwindLogo /> },
  { name: "Three.js", icon: <ThreeLogo /> },
  { name: "GSAP", icon: <GsapLogo /> },
  { name: "TypeScript", icon: <TypeScriptLogo /> },
];

const certificatesData = [
  {
    icon: "🎓",
    title: "Undergraduate Informatics",
    issuer: 'UPN "Veteran" Jawa Timur',
    status: "Bachelor's Degree • Active Student",
  },
  {
    icon: "🎨",
    title: "UI/UX Design Specialization",
    issuer: "MySkill Certification",
    status: "Certified • Intensive Bootcamp",
  },
];

export default function NovaGlassPortfolio() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [activeGallery, setActiveGallery] = useState<0 | 1>(0);

  const displayedProjects = activeGallery === 0 ? caseStudiesData : posterWorksData;

  const toggleGallery = () => {
    setActiveGallery((prev) => (prev === 0 ? 1 : 0));
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const scrollToCaseStudies = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Background Animated Ambient Lights */}
      <div className="ambient-scene" aria-hidden="true">
        <div className="ambient-orb orb-1" />
        <div className="ambient-orb orb-2" />
        <div className="ambient-orb orb-3" />
      </div>

      {/* Floating Pill Navbar (Model based on reference image with initial color palette) */}
      <PillNavbar onHireMeClick={() => setIsContactOpen(true)} />

      <div className="nova-viewport">
        {/* ========================================================
            SECTION 1: HERO PANEL (#hero / #home)
        ======================================================== */}
        <section className="glass-panel hero-card" id="hero">
          {/* Header Row */}
          <div className="hero-header-row">
            <a href="#hero" className="brand-mark">
              <span className="brand-logo-icon">
                <BrandLogoIcon />
              </span>
              <span className="brand-name">Evelynda Nurita Arvizetty</span>
            </a>

            <div className="availability-pill">
              <span className="status-dot" />
              <span>Available for Freelance</span>
            </div>
          </div>

          {/* Body Grid */}
          <div className="hero-body-grid">
            {/* Left Content */}
            <div className="hero-text-col">
              <div className="hero-greeting-pill">
                <span className="greeting-wave">👋</span>
                <span>Hi, I&apos;m Eve</span>
              </div>

              <div className="chrome-container">
                <h1 className="chrome-title">
                  <span className="chrome-line">HI, I&apos;M</span>
                  <span className="chrome-line">EVE</span>
                </h1>
                <span className="chrome-sparkle">✦</span>
              </div>

              <div className="hero-fullname-wrapper">
                <span className="hero-fullname-text">Evelynda Nurita Arvizetty</span>
              </div>

              <h2 className="hero-role-title">
                UI/UX Designer &amp; Creative Designer
              </h2>

              <p className="hero-bio">
                Evelynda Nurita Arvizetty — I design intuitive interfaces and digital experiences that blend
                clarity, functionality, and innovation.
              </p>

              <div className="hero-cta-group">
                <button
                  type="button"
                  className="btn-cyan-gradient"
                  onClick={scrollToCaseStudies}
                  id="hero-view-work-btn"
                >
                  <span>View Work</span>
                  <span>↓</span>
                </button>
                <a
                  href="/CV_Evelynda_Nurita_Arvizetty.pdf"
                  download="CV_Evelynda_Nurita_Arvizetty.pdf"
                  className="btn-glass-pill"
                  id="hero-download-cv-btn"
                >
                  <span>Download CV</span>
                  <span>⤓</span>
                </a>
              </div>
            </div>

            {/* Right: Portrait of Evelyn */}
            <div className="hero-portrait-wrapper">
              <div className="hero-portrait-frame">
                <Image
                  src="/EVELYN.JPG"
                  alt="Evelyn - UI/UX Designer & Creative Designer"
                  fill
                  priority
                  className="hero-portrait-img"
                  sizes="(max-width: 900px) 100vw, 380px"
                />
                <div className="hero-portrait-sheen" />
              </div>

              {/* Rotating Circular Futuristic Badge */}
              <div
                className="hero-rotating-badge"
                onClick={() => setIsContactOpen(true)}
                title="Experimental Lab • Click to connect"
              >
                <svg className="badge-text-svg" viewBox="0 0 110 110">
                  <path
                    id="circlePath"
                    d="M 55, 55 m -38, 0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                    fill="none"
                  />
                  <text
                    fontSize="7.8"
                    fontWeight="700"
                    letterSpacing="0.18em"
                    fill="currentColor"
                    style={{ textTransform: "uppercase" }}
                  >
                    <textPath href="#circlePath" startOffset="0%">
                      • DESIGNING THE FUTURE • EXPERIMENTAL LAB
                    </textPath>
                  </text>
                </svg>
                <span className="badge-center-star">✦</span>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            SECTION 2: ABOUT / STATS & QUOTE BAR (#about)
        ======================================================== */}
        <section className="glass-panel stats-ribbon" id="about" aria-label="About & Key Metrics">
          <div className="stat-item">
            <span className="stat-icon">🪪</span>
            <div className="stat-value">1+</div>
            <div className="stat-label">Year of<br />Experience</div>
          </div>

          <div className="stat-item">
            <span className="stat-icon">⚙️</span>
            <div className="stat-value">40+</div>
            <div className="stat-label">Projects<br />Completed</div>
          </div>

          <div className="stat-item">
            <span className="stat-icon">👥</span>
            <div className="stat-value">25+</div>
            <div className="stat-label">Happy<br />Clients</div>
          </div>

          <div className="stats-divider" />

          <div className="quote-block">
            <p className="quote-text">
              &ldquo;Design is not just what it looks like and feels like. Design is how it works.&rdquo;
            </p>
            <span className="quote-author">— Steve Jobs</span>
          </div>
        </section>

        {/* ========================================================
            SECTION 3: FEATURED CASE STUDIES (#projects)
        ======================================================== */}
        <section
          className="section-case-studies"
          id="projects"
          aria-label="Featured Case Studies"
        >
          <div className="case-studies-header">
            <div className="pill-section-badge">
              <span className="pill-star">✦</span>
              <span>
                {activeGallery === 0 ? "Featured Case Studies" : "Promotional Posters"}
              </span>
            </div>
            <div className="carousel-controls">
              <div className="carousel-dots" role="tablist" aria-label="Pilih kategori karya">
                <button
                  type="button"
                  className={`carousel-dot ${activeGallery === 0 ? "active" : ""}`}
                  onClick={() => setActiveGallery(0)}
                  aria-label="Case Studies"
                  aria-selected={activeGallery === 0}
                  role="tab"
                  title="UI/UX Case Studies"
                />
                <button
                  type="button"
                  className={`carousel-dot ${activeGallery === 1 ? "active" : ""}`}
                  onClick={() => setActiveGallery(1)}
                  aria-label="Promotional Posters"
                  aria-selected={activeGallery === 1}
                  role="tab"
                  title="Poster Promosi"
                />
              </div>
              <button
                type="button"
                className="carousel-nav-btn carousel-nav-prev"
                onClick={toggleGallery}
                aria-label="Previous Gallery"
                title={activeGallery === 0 ? "Lihat Poster Promosi" : "Kembali ke Case Studies"}
              >
                ❮
              </button>
              <button
                type="button"
                className="carousel-nav-btn"
                onClick={toggleGallery}
                aria-label="Next Gallery"
                title={activeGallery === 0 ? "Lihat Poster Promosi" : "Kembali ke Case Studies"}
              >
                ❯
              </button>
            </div>
          </div>

          <div className="case-studies-grid">
            {displayedProjects.map((project) => (
              <article
                key={project.id}
                className="glass-panel glass-interactive case-card"
                onClick={() => setSelectedProject(project)}
              >
                <div className={`case-preview-frame ${project.isPoster ? "is-poster" : ""}`}>
                  <span className="case-num-pill">{project.num}</span>
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className={`case-preview-img ${project.isPoster ? "is-poster" : ""}`}
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>

                <div className="case-card-body">
                  <h3 className="case-title">{project.title}</h3>
                  <p className="case-desc">{project.desc}</p>
                  <div className="case-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="case-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ========================================================
            SECTION 4: CERTIFICATES & CREDENTIALS (#certificates)
        ======================================================== */}
        <section
          className="glass-panel certificates-ribbon"
          id="certificates"
          aria-label="Certificates & Credentials"
        >
          <div className="case-studies-header" style={{ padding: 0 }}>
            <div className="pill-section-badge">
              <span className="pill-star">✦</span>
              <span>Education &amp; Certificates</span>
            </div>
          </div>

          <div className="certificates-grid">
            {certificatesData.map((cert) => (
              <div key={cert.title} className="cert-card">
                <div className="cert-icon">{cert.icon}</div>
                <div className="cert-info">
                  <h4 className="cert-title">{cert.title}</h4>
                  <p className="cert-issuer">{cert.issuer}</p>
                  <span className="cert-year">{cert.status}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================
            SECTION 5: TRIPLE BENTO GRID (#skills)
        ======================================================== */}
        <section className="triple-bento-grid" id="skills" aria-label="Capabilities and Philosophy">
          {/* Bento 1: Skills & Expertise */}
          <div className="glass-panel bento-card">
            <div className="bento-header">
              <h3 className="bento-header-title">
                <span className="pill-star">✦</span>
                <span>Skills &amp; Expertise</span>
              </h3>
            </div>

            <div className="skills-list">
              {skillsData.map((skill) => (
                <div key={skill.name} className="skill-row">
                  <div className="skill-meta">
                    <span>{skill.name}</span>
                    <span className="skill-pct">{skill.pct}%</span>
                  </div>
                  <div className="skill-track">
                    <div
                      className="skill-fill"
                      style={{ width: `${skill.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bento 2: Tech Stack */}
          <div className="glass-panel bento-card">
            <div className="bento-header">
              <h3 className="bento-header-title">
                <span className="pill-star">✦</span>
                <span>Tech Stack</span>
              </h3>
            </div>

            <div className="tech-grid">
              {techStackData.map((tech) => (
                <div
                  key={tech.name}
                  className="tech-tile"
                  title={`${tech.name} mastery`}
                >
                  <span className="tech-icon">{tech.icon}</span>
                  <span className="tech-name">{tech.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bento 3: Design Philosophy */}
          <div className="glass-panel bento-card">
            <div className="bento-header">
              <h3 className="bento-header-title">
                <span className="pill-star">✦</span>
                <span>Design Philosophy</span>
              </h3>
            </div>

            <div className="philosophy-container">
              {/* Concentric Orbital Rings */}
              <div className="orbital-ring orbital-ring-outer" />
              <div className="orbital-ring orbital-ring-inner" />

              {/* 4 Cardinal Pillars */}
              <div className="compass-pillar pillar-top">Human<br />Centered</div>
              <div className="compass-pillar pillar-right">Clean<br />Aesthetics</div>
              <div className="compass-pillar pillar-bottom">Impactful<br />Experiences</div>
              <div className="compass-pillar pillar-left">Purposeful<br />Design</div>

              {/* 3D Holographic Isometric Glass Cube */}
              <div className="holo-cube-wrapper" title="Futuristic Design Core">
                <HoloCubeSvg />
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            SECTION 6: FOOTER CONTACT BENTO (#contact)
        ======================================================== */}
        <section className="footer-bento-grid" id="contact" aria-label="Contact and Connect">
          {/* Card 1: Extraordinary CTA */}
          <div className="glass-panel cta-card">
            <div>
              <h3 className="cta-headline">
                Let&apos;s Build<br />Something<br />Extraordinary
              </h3>
              <p className="cta-subtext" style={{ marginTop: "0.85rem" }}>
                Have a project in mind or want to collaborate? I&apos;m always open
                to new opportunities.
              </p>
            </div>

            <button
              type="button"
              className="btn-cta-get-in-touch"
              onClick={() => setIsContactOpen(true)}
              id="cta-get-in-touch-btn"
            >
              <span>Get In Touch</span>
              <span>→</span>
            </button>
          </div>

          {/* Card 2: Contact List */}
          <div className="glass-panel contact-card">
            <div>
              <h4 className="contact-card-title">Contact</h4>
              <div className="contact-items-stack" style={{ marginTop: "1rem" }}>
                <a
                  href="mailto:evelynnurita180@gmail.com"
                  className="contact-item-link"
                  onClick={(e) => {
                    e.preventDefault();
                    handleCopy("evelynnurita180@gmail.com", "Email");
                  }}
                  title="Click to copy email"
                >
                  <span className="contact-icon-glyph">✉️</span>
                  <span>evelynnurita180@gmail.com</span>
                  {copiedText === "Email" && (
                    <span style={{ fontSize: "0.65rem", color: "#38bdf8", marginLeft: "auto" }}>
                      Copied!
                    </span>
                  )}
                </a>

                <a
                  href="tel:+6285177448300"
                  className="contact-item-link"
                  onClick={(e) => {
                    e.preventDefault();
                    handleCopy("085177448300", "Phone");
                  }}
                  title="Click to copy phone"
                >
                  <span className="contact-icon-glyph">📞</span>
                  <span>085177448300</span>
                  {copiedText === "Phone" && (
                    <span style={{ fontSize: "0.65rem", color: "#38bdf8", marginLeft: "auto" }}>
                      Copied!
                    </span>
                  )}
                </a>

                <div className="contact-item-link">
                  <span className="contact-icon-glyph">📍</span>
                  <span>Surabaya, Jawa Timur</span>
                </div>
              </div>
            </div>

            {/* Social Circle Links */}
            <div className="socials-row">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle-btn"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                in
              </a>
              <a
                href="https://dribbble.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle-btn"
                aria-label="Dribbble"
                title="Dribbble"
              >
                🏀
              </a>
              <a
                href="https://behance.net"
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle-btn"
                aria-label="Behance"
                title="Behance"
              >
                Bē
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="social-circle-btn"
                aria-label="GitHub"
                title="GitHub"
              >
                🐙
              </a>
            </div>
          </div>

          {/* Card 3: Liquid Glass Sculpture & Floating QR Code */}
          <div className="glass-panel connect-card">
            <div className="liquid-glass-art">
              <LiquidGlassSculptureSvg />
            </div>

            <div className="floating-qr-card">
              <div className="qr-card-title">Let&apos;s Connect</div>
              <p className="qr-card-text">
                Scan to view my work and connect.
              </p>
              <div className="qr-code-svg-wrap">
                <QrCodeSvg />
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================
            SECTION 7: BOTTOM COPYRIGHT BAR
        ======================================================== */}
        <footer className="nova-bottom-bar">
          <div>© 2026 Evelynda Nurita Arvizetty. All rights reserved.</div>
          <span className="bottom-center-star">✦</span>
          <div className="bottom-tagline">Designing Tomorrow, Today</div>
        </footer>
      </div>

      {/* Interactive Modals */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
