"use client";

import { useState } from "react";

const projects = [
  {
    title: "Experience Technologies Management System",
    category: "Client Project • Business Management",
    description:
      "A repair-business management platform built around the full device-repair lifecycle, including customer intake, repair tracking, technician workflows, multi-branch operations, inventory, spare parts, role-based access and business reporting. Built with a Next.js frontend, Flask backend and Supabase PostgreSQL.",
    tags: ["Next.js", "TypeScript", "Flask", "PostgreSQL", "Supabase", "RBAC"],
    link: "#contact",
    available: false,
    status: "Client system • active development",
  },
  {
    title: "Levetor Hub — E-Commerce Platform",
    category: "Full-Stack Web & Backend",
    description:
      "An e-commerce platform with product catalogue, customer registration and login, cart and order workflows, payment initialization and verification with Paystack, Firebase notifications and administration features.",
    tags: ["Python", "Flask", "REST API", "Paystack", "Firebase"],
    link: "https://github.com/Sirsolo-coder/levetor-hub",
    available: true,
    status: "Backend deployed",
  },
  {
    title: "Levetor Hub Mobile",
    category: "Flutter Android Application",
    description:
      "A Flutter shopping app connected to the Levetor Hub API, with product browsing, cart, product details, customer authentication, order history and account features. Android builds were generated and tested on a physical device.",
    tags: ["Flutter", "Dart", "Android", "REST API", "Firebase"],
    link: "https://github.com/Sirsolo-coder/levetor-hub-mobile",
    available: true,
    status: "Android build tested",
  },
  {
    title: "Technovate Global Solutions Website",
    category: "Company Website • Digital Services",
    description:
      "A company website for Technovate Global Solutions Limited, presenting software and AI development, data science and IT consulting, solar and electrical services, and procurement and supply. Includes a project portfolio and service-focused content.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Responsive Design"],
    link: "#contact",
    available: false,
    status: "Company project",
  },
  {
    title: "XSPay-Go",
    category: "Marketplace & Digital Services",
    description:
      "A mobile and backend product concept that evolved toward a marketplace connecting customers with reliable stores and service providers. The product direction prioritizes dependable listings and service discovery rather than an unverified live-wallet model.",
    tags: ["Flutter", "Python", "Flask", "REST API", "Marketplace"],
    link: "#contact",
    available: false,
    status: "In development",
  },
  {
    title: "ClerkMate",
    category: "Offline-First Mobile Application",
    description:
      "An Android-first Flutter application designed to help clinical students organize clinical postings and logbook records offline, with local data storage and PIN-protected access.",
    tags: ["Flutter", "Dart", "SQLite", "Offline-First", "Android"],
    link: "#contact",
    available: false,
    status: "In development",
  },
  {
    title: "NexBot AI Voice Companion",
    category: "Conversational AI Prototype",
    description:
      "A voice-oriented AI companion prototype demonstrating conversational interaction and an accessible interface, built with Python, Gradio and Hugging Face.",
    tags: ["Python", "Gradio", "Hugging Face", "AI"],
    link: "#contact",
    available: false,
    status: "Prototype",
  },
  {
    title: "Physics Solutions AI Calculator",
    category: "AI • Education",
    description:
      "An AI-assisted physics learning and calculation concept intended to help learners work through physics problems and understand solution steps.",
    tags: ["Python", "AI", "Physics", "Problem Solving"],
    link: "#contact",
    available: false,
    status: "Project",
  },
  {
    title: "AI Solar Power System Estimator",
    category: "Software • Renewable Energy",
    description:
      "A Flask-based solar system estimation tool designed to guide users through power requirements and component sizing, with professional PDF report generation.",
    tags: ["Python", "Flask", "Solar Energy", "ReportLab"],
    link: "#contact",
    available: false,
    status: "Project",
  },
  {
    title: "Data Analytics & Business Dashboards",
    category: "Data Science • Analytics",
    description:
      "Hands-on analytics work covering supermarket sales, customer churn, student performance, data cleaning, exploratory analysis, reporting and dashboard development.",
    tags: ["Python", "Pandas", "SQL", "Excel", "Power BI"],
    link: "#contact",
    available: false,
    status: "Analytics projects",
  },
  {
    title: "Wildlife Conservation Computer Vision",
    category: "Applied AI • Computer Vision",
    description:
      "An applied computer-vision learning project exploring image classification for a wildlife-conservation use case focused on Côte d'Ivoire.",
    tags: ["Python", "Computer Vision", "TensorFlow", "Image Classification"],
    link: "#contact",
    available: false,
    status: "Learning project",
  },
  {
    title: "Applied AI Lab Projects",
    category: "AI • Practical Learning",
    description:
      "Practical applied-AI exercises including computer-vision work, a sea-creatures image-classification task, and analysis/reporting exercises such as supermarket and churn insights.",
    tags: ["Python", "AI/ML", "Computer Vision", "Data Analysis"],
    link: "#contact",
    available: false,
    status: "Training & practice",
  },
];

const skills = [
  "Python",
  "Flask",
  "Next.js",
  "React",
  "TypeScript",
  "JavaScript",
  "Flutter",
  "Dart",
  "SQL",
  "PostgreSQL",
  "Supabase",
  "Firebase",
  "REST APIs",
  "Authentication & RBAC",
  "Paystack",
  "Pandas",
  "NumPy",
  "Power BI",
  "Excel",
  "Git & GitHub",
  "AI / Machine Learning",
  "Computer Vision",
  "Data Analysis",
  "ReportLab",
];

const services = [
  {
    number: "01",
    title: "Business Websites",
    description:
      "Professional, responsive websites that explain your services, build trust and help customers contact your business.",
  },
  {
    number: "02",
    title: "E-Commerce Websites",
    description:
      "Online stores with product catalogues, customer accounts, order workflows and payment-provider integration.",
  },
  {
    number: "03",
    title: "Custom Web Applications",
    description:
      "Business dashboards, management systems, portals, APIs, databases and role-based workflows built around your operations.",
  },
  {
    number: "04",
    title: "Mobile App Development",
    description:
      "Flutter applications for Android and cross-platform use, connected to secure backend services and APIs.",
  },
  {
    number: "05",
    title: "AI & Automation",
    description:
      "Practical AI prototypes, intelligent assistants, computer-vision experiments and workflow automation.",
  },
  {
    number: "06",
    title: "Data Analytics",
    description:
      "Data preparation, exploratory analysis, visualization and business reporting using Python, SQL, Excel and Power BI.",
  },
];

const socialLinks = {
  github: "https://github.com/Sirsolo-coder",
  linkedin: "https://www.linkedin.com/in/sunday-solomon-4a927527a",
  facebook: "https://www.facebook.com/profile.php?id=61595014437250",
  email: "sundaysolomoneleojo@gmail.com",
  whatsapp: "https://wa.me/2349057971912",
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <nav className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          Solomon<span>.</span>
        </a>
        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? "×" : "☰"}
        </button>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {["Home", "About", "Skills", "Projects", "Services", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
              {item}
            </a>
          ))}
        </div>
      </nav>

      <section id="home" className="hero section">
        <div className="hero-content">
          <div className="hero-profile">
            <div className="profile-image-wrapper">
              <img src="/profile-picture.jpg" alt="Solomon Sunday Ele-ojo" className="profile-image" />
            </div>
            <div className="profile-name-marquee" aria-label="Solomon Sunday Ele-ojo">
              <span aria-hidden="true">Solomon Sunday Ele-ojo</span>
            </div>
            <p className="eyebrow">AI • SOFTWARE • DATA</p>
          </div>
          <h1>Software Engineering <span>with AI &amp; Data.</span></h1>
          <p className="hero-subtitle">Full-Stack Software Developer | AI &amp; Data Science Practitioner</p>
          <p className="hero-text">
            I design and build business websites, e-commerce platforms, custom web systems,
            mobile applications, AI prototypes and data-driven solutions that solve practical problems.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="button primary">Explore My Work</a>
            <a href="#contact" className="button secondary">Work With Me</a>
          </div>
          <div className="social-links">
            <a href={socialLinks.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href={socialLinks.facebook} target="_blank" rel="noreferrer">Facebook ↗</a>
            <a href={`mailto:${socialLinks.email}`}>Email ↗</a>
            <a href={socialLinks.whatsapp} target="_blank" rel="noreferrer">WhatsApp ↗</a>
          </div>
        </div>
        <div className="hero-card">
          <div className="code-window">
            <div className="window-top" aria-hidden="true"><span></span><span></span><span></span></div>
            <pre>{`const developer = {
  name: "Solomon Sunday",
  builds: [
    "Business Websites",
    "Web & Mobile Apps",
    "AI Solutions",
    "Data Products"
  ],
  focus: "Solving real problems"
};`}</pre>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="section-heading">
          <p className="eyebrow">ABOUT ME</p>
          <h2>Professional profile.</h2>
        </div>
        <div className="about-grid">
          <div>
            <p className="large-text">
              I&apos;m <strong>Solomon Sunday Ele-ojo</strong>, an AI-powered software developer,
              full-stack web and mobile developer, and data science practitioner based in Nigeria.
            </p>
            <p>
              I hold a B.Sc. in Physics. My scientific background supports analytical thinking,
              mathematical reasoning and structured problem-solving. I apply those skills to software
              engineering, AI, data analysis and technology products.
            </p>
            <p>
              In 2026, I worked across client software, e-commerce, business websites, Flutter apps,
              backend APIs, database systems, AI prototypes, renewable-energy software concepts and
              data analytics. I also build through my company, Technovate Global Solutions Limited.
            </p>
          </div>
          <div className="info-card">
            <div><span>Education</span><strong>B.Sc. Physics</strong></div>
            <div><span>Base</span><strong>Nigeria</strong></div>
            <div><span>Company</span><strong>Technovate Global Solutions</strong></div>
            <div><span>Focus</span><strong>Software, AI & Data</strong></div>
            <div><span>Availability</span><strong>Open to Projects & Opportunities</strong></div>
          </div>
        </div>
      </section>

      <section id="skills" className="section section-dark">
        <div className="section-heading">
          <p className="eyebrow">TECHNICAL SKILLS</p>
          <h2>Technical expertise.</h2>
        </div>
        <div className="skills-grid">
          {skills.map((skill) => <div className="skill" key={skill}>{skill}</div>)}
        </div>
      </section>

      <section id="projects" className="section">
        <div className="section-heading">
          <p className="eyebrow">2026 PROJECT PORTFOLIO</p>
          <h2>Selected projects &amp; technical work.</h2>
          <p>
            A broader view of my 2026 work. Project labels distinguish deployed components,
            active development, prototypes, and learning projects.
          </p>
        </div>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>
              <div className="project-top">
                <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="project-category">{project.category}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tags">
                {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              {project.available ? (
                <a href={project.link} target="_blank" rel="noreferrer" className="project-link">
                  View on GitHub ↗
                </a>
              ) : (
                <span className="project-link project-link-disabled">{project.status}</span>
              )}
            </article>
          ))}
        </div>
      </section>

      <section id="services" className="section section-dark">
        <div className="section-heading">
          <p className="eyebrow">SERVICES</p>
          <h2>Services &amp; capabilities.</h2>
          <p>From a business website to a custom application, I can help take an idea into a working product.</p>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.number}>
              <div className="service-icon">{service.number}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section experience-section">
        <div className="section-heading">
          <p className="eyebrow">BACKGROUND</p>
          <h2>Professional background.</h2>
        </div>
        <div className="timeline">
          <div className="timeline-item">
            <span>Education</span>
            <h3>B.Sc. Physics</h3>
            <p>Scientific reasoning, mathematics, analytical methods and research foundations.</p>
          </div>
          <div className="timeline-item">
            <span>Technical Experience</span>
            <h3>Kogi State Broadcasting Corporation</h3>
            <p>Industrial experience with the Engineering Department, supporting practical technical learning.</p>
          </div>
          <div className="timeline-item">
            <span>Entrepreneurship</span>
            <h3>Technovate Global Solutions Limited</h3>
            <p>Building digital services across software development and AI, data and IT consulting, solar and electrical services, and procurement.</p>
          </div>
          <div className="timeline-item">
            <span>2026 — Current Focus</span>
            <h3>Full-Stack Development, AI & Data</h3>
            <p>Developing client systems, business applications, mobile products, AI prototypes and data projects.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="contact-content">
          <p className="eyebrow">LET&apos;S WORK TOGETHER</p>
          <h2>Let&apos;s create something impactful.</h2>
          <p>
            Contact me about a business website, online store, custom management system,
            mobile app, AI solution, data project or technical collaboration.
          </p>
          <a href={`mailto:${socialLinks.email}`} className="button primary">Start a Conversation</a>
          <a href={socialLinks.whatsapp} className="button secondary whatsapp-button" target="_blank" rel="noreferrer">Chat on WhatsApp · 09057971912</a>
          <div className="contact-links">
            <a href={`mailto:${socialLinks.email}`}>{socialLinks.email}</a>
            <a href={socialLinks.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={socialLinks.facebook} target="_blank" rel="noreferrer">Facebook</a>
            <a href={socialLinks.whatsapp} target="_blank" rel="noreferrer">WhatsApp: 09057971912</a>
          </div>
        </div>
      </section>

      <footer>
        <p>© {new Date().getFullYear()} Solomon Sunday Ele-ojo.</p>
        <p>Built with Next.js.</p>
      </footer>
    </main>
  );
}
