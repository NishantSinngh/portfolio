import "./App.css";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";


type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right";
};

const projects = [
  {
    number: "01",
    name: "TalentVision",
    type: "Workforce Management / Job Marketplace",
    stack: ["React Native", "Axios", "Socket.IO", "Firebase"],
    description:
      "A workforce and job marketplace application built from scratch with real-time communication and notification-driven workflows.",
    highlights: [
      "Complete UI implementation",
      "REST API integration",
      "Real-time chat with Socket.IO",
      "Push notifications",
    ],
  },
  {
    number: "02",
    name: "E-Learning",
    type: "Financial Education Platform",
    stack: ["React Native", "ZegoCloud", "Razorpay", "Socket.IO"],
    description:
      "A financial education platform combining recorded courses, live streaming, real-time playback tracking and subscription-based content.",
    highlights: [
      "Low-latency live streaming",
      "Optimized video playback",
      "Playback progress synchronization",
      "Razorpay payment integration",
    ],
    link: "https://play.google.com/store/apps/details?id=com.bmlearning",
  },
  {
    number: "03",
    name: "Finamantic",
    type: "Financial Tracking / Expense Management",
    stack: ["React Native", "Android", "iOS"],
    description:
      "A production React Native application where I handled a major framework upgrade and cross-platform compatibility issues.",
    highlights: [
      "RN 0.68.2 → 0.81.5 upgrade",
      "Dependency conflict resolution",
      "Android build fixes",
      "iOS build fixes",
    ],
  },
  {
    number: "04",
    name: "DogPack",
    type: "Dog Parks & Services",
    stack: ["React Native", "Maps"],
    description:
      "A location-focused mobile application with map-based experiences and enhanced location visualization.",
    highlights: [
      "Dark map theme",
      "Street View integration",
      "Fallback handling",
      "Improved map experience",
    ],
    link: "https://play.google.com/store/apps/details?id=com.dogpack",
  },
  {
    number: "05",
    name: "Pocket Attorney",
    type: "Legal Services",
    stack: ["React Native", "Socket.IO"],
    description:
      "A legal-services mobile application focused on dynamic API-driven interfaces and real-time communication.",
    highlights: [
      "REST API integration",
      "Dynamic UI rendering",
      "Real-time chat",
      "Production application support",
    ],
    link: "https://play.google.com/store/apps/details?id=com.app.pocketattorney",
  },
];

const skills = [
  "React Native",
  "React.js",
  "JavaScript",
  "TypeScript",
  "REST APIs",
  "Redux Toolkit",
  "Context API",
  "Firebase",
  "Socket.IO",
  "Git",
  "Android Studio",
  "Xcode",
];

const experience = [
  {
    year: "2026",
    company: "Comfygen Technologies",
    role: "React Native Developer",
    period: "Apr 2026 — Jun 2026",
    description:
      "Architected and developed cross-platform mobile applications from scratch, working on scalable structures, navigation, live streaming, video playback and payment integrations.",
  },
  {
    year: "2025 — 2026",
    company: "The NineHertz",
    role: "Associate Software Engineer",
    period: "Jun 2025 — Apr 2026",
    description:
      "Developed and maintained production-level iOS and Android applications, integrated REST and Firebase APIs, fixed production issues and handled React Native version upgrades.",
  },
  {
    year: "2024 — 2025",
    company: "The NineHertz",
    role: "React Native Developer — Intern",
    period: "Nov 2024 — Jun 2025",
    description:
      "Worked on mobile application features using React Native, JavaScript, TypeScript and Redux while integrating APIs, updating screens and assisting with debugging.",
  },
];

function Reveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal reveal-${direction} ${visible ? "reveal-visible" : ""} ${className}`}
      style={{ "--delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}

function ArrowUpRight() {
  return <span className="arrow">↗</span>;
}

function MagneticButton({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement | null>(null);

  const handleMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    el.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
  };

  const reset = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  return (
    <a
      ref={ref}
      href={href}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={`magnetic-button ${secondary ? "magnetic-button-secondary" : ""}`}
    >
      {children}
    </a>
  );
}

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mouse, setMouse] = useState({ x: 50, y: 50 });
  const [cursorVisible, setCursorVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const height =
        document.documentElement.scrollHeight - window.innerHeight;

      setScrollProgress(height > 0 ? (scrollTop / height) * 100 : 0);
    };

    const handleMouse = (event: MouseEvent) => {
      setMouse({
        x: (event.clientX / window.innerWidth) * 100,
        y: (event.clientY / window.innerHeight) * 100,
      });
      setCursorVisible(true);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouse);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouse);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div
      className="site-shell"
      style={
        {
          "--mouse-x": `${mouse.x}%`,
          "--mouse-y": `${mouse.y}%`,
        } as CSSProperties
      }
    >
      <div
        className={`custom-cursor ${cursorVisible ? "cursor-visible" : ""}`}
        style={{ left: `${mouse.x}%`, top: `${mouse.y}%` }}
      />

      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="mouse-light" />
      <div className="grain" />
      <div className="grid-overlay" />

      <header className="site-header">
        <nav className="nav">
          <a href="#top" className="brand" onClick={closeMenu}>
            <span className="brand-mark">NS</span>
            <span className="brand-name">Nishant Singh</span>
          </a>

          <div className="desktop-nav">
            {["About", "Work", "Experience", "Contact"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="nav-link">
                {item}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <a
              href="/Nishant_Singh.pdf"
              download="Nishant_Singh.pdf"
              className="resume-nav"
            >
              Resume <ArrowUpRight />
            </a>

            <a href="mailto:singh.nishant.dev@gmail.com" className="talk-button">
              Let's talk
            </a>
          </div>

          <button
            aria-label="Toggle menu"
            className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </nav>

        <div className={`mobile-menu ${menuOpen ? "mobile-menu-open" : ""}`}>
          {["About", "Work", "Experience", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}

          <a
            href="/Nishant_Singh.pdf"
            download="Nishant_Singh_Resume.pdf"
            onClick={closeMenu}
          >
            Download Resume ↗
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-orbit orbit-one" />
          <div className="hero-orbit orbit-two" />

          <div className="hero-content">
            <Reveal delay={50}>
              <div className="availability">
                <span className="availability-dot">
                  <span />
                </span>
                Available for opportunities
              </div>
            </Reveal>

            <Reveal delay={130}>
              <div className="hero-kicker">
                <span>01</span>
                Software Engineer
              </div>
            </Reveal>

            <div className="hero-title-wrap">
              <Reveal delay={210} direction="left">
                <h1 className="hero-title">
                  Building
                  <span className="hero-title-offset">software</span>
                  <em>experiences.</em>
                </h1>
              </Reveal>

              <div className="hero-side-note">
                <span>SCROLL</span>
                <span className="scroll-line" />
                <span>01 / 04</span>
              </div>
            </div>

            <div className="hero-bottom">
              <Reveal delay={360}>
                <p className="hero-description">
                  I&apos;m Nishant — a Software Engineer focused on building
                  production-ready cross-platform mobile applications and web
                  experiences, with a focus on real-time features, APIs and clean interfaces.
                </p>
              </Reveal>

              <Reveal delay={450} direction="right">
                <div className="hero-actions">
                  <MagneticButton href="#work">
                    Explore my work <span>↓</span>
                  </MagneticButton>

                  <MagneticButton
                    href="/Nishant_Singh.pdf"
                    secondary
                  >
                    Download resume <ArrowUpRight />
                  </MagneticButton>
                </div>
              </Reveal>
            </div>

            <Reveal delay={540}>
              <div className="hero-meta">
                <span>1.5+ YEARS EXPERIENCE</span>
                <span>MOBILE + WEB</span>
                <span>JAIPUR, INDIA</span>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="about" className="section section-dark">
          <div className="section-inner about-grid">
            <Reveal direction="left">
              <div className="section-intro">
                <span className="section-label">01 / About</span>
                <p>
                  Turning complicated product requirements into reliable products across
                  mobile and web.
                </p>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="about-copy">
                <p className="large-copy">
                  I build cross-platform <span>mobile applications</span> and web
                  experiences from the ground up — from responsive interfaces and
                  APIs to real-time communication, payments, media and performance.
                </p>

                <div className="about-stats">
                  <div>
                    <span>FOCUS</span>
                    <strong>Mobile · Web · TypeScript</strong>
                  </div>
                  <div>
                    <span>STRENGTHS</span>
                    <strong>Real-time · APIs · Performance</strong>
                  </div>
                  <div>
                    <span>PLATFORMS</span>
                    <strong>Android · iOS · Web</strong>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="ticker" aria-label="Technology ticker">
          <div className="ticker-track">
            {[...skills, ...skills].map((skill, index) => (
              <span key={`${skill}-${index}`}>
                {skill} <b>✦</b>
              </span>
            ))}
          </div>
        </section>

        <section className="section toolkit-section">
          <div className="section-inner">
            <Reveal>
              <div className="section-heading-row">
                <span className="section-label">Toolkit</span>
                <span className="muted">Tools I use to build products</span>
              </div>
            </Reveal>

            <div className="skill-grid">
              {skills.map((skill, index) => (
                <Reveal key={skill} delay={index * 45}>
                  <div className="skill-card">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <strong>{skill}</strong>
                    <i>↗</i>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="section section-dark work-section">
          <div className="section-inner">
            <Reveal direction="left">
              <div className="work-heading">
                <div>
                  <span className="section-label">02 / Selected Work</span>
                </div>
                <h2>
                  Things I&apos;ve
                  <br />
                  <em>worked on.</em>
                </h2>
              </div>
            </Reveal>

            <div className="projects">
              {projects.map((project, index) => (
                <Reveal key={project.name} delay={index * 70}>
                  <article className="project-card">
                    <div className="project-number">{project.number}</div>

                    <div className="project-main">
                      <div className="project-top">
                        <div>
                          <span className="project-type">{project.type}</span>
                          <h3>{project.name}</h3>
                        </div>

                        {project.link ? (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            className="project-link"
                            aria-label={`Open ${project.name}`}
                          >
                            <ArrowUpRight />
                          </a>
                        ) : null}
                      </div>

                      <p className="project-description">{project.description}</p>

                      <div className="project-lower">
                        <div className="project-highlights">
                          {project.highlights.map((highlight) => (
                            <span key={highlight}>
                              <b>↳</b>
                              {highlight}
                            </span>
                          ))}
                        </div>

                        <div className="project-stack">
                          {project.stack.map((tech) => (
                            <span key={tech}>{tech}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section experience-section">
          <div className="section-inner">
            <Reveal direction="left">
              <div className="work-heading experience-heading">
                <div>
                  <span className="section-label">03 / Experience</span>
                </div>
                <h2>
                  Where I&apos;ve
                  <br />
                  <em>been.</em>
                </h2>
              </div>
            </Reveal>

            <div className="experience-list">
              {experience.map((job, index) => (
                <Reveal key={`${job.company}-${job.role}`} delay={index * 120}>
                  <article className="experience-row">
                    <div className="experience-year">{job.year}</div>

                    <div className="experience-content">
                      <div className="experience-top">
                        <div>
                          <h3>{job.company}</h3>
                          <span>{job.role}</span>
                        </div>
                        <time>{job.period}</time>
                      </div>

                      <p>{job.description}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="contact-noise" />

          <div className="section-inner contact-inner">
            <Reveal>
              <span className="section-label">04 / Contact</span>
            </Reveal>

            <Reveal delay={100} direction="left">
              <h2>
                Let&apos;s build
                <br />
                <em>something good.</em>
              </h2>
            </Reveal>

            <Reveal delay={200}>
              <div className="contact-bottom">
                <div>
                  <span className="contact-label">EMAIL</span>
                  <a href="mailto:singh.nishant.dev@gmail.com">
                    singh.nishant.dev@gmail.com
                  </a>
                </div>

                <div className="contact-links">
                  <a
                    href="https://www.linkedin.com/in/nishant-sinngh"
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn <ArrowUpRight />
                  </a>

                  <a
                    href="/Nishant_Singh.pdf"
                    download="Nishant_Singh_Resume.pdf"
                  >
                    Resume <ArrowUpRight />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Nishant Singh</span>
        <span>Software Engineer · Mobile + Web</span>
        <span>Built with React + Tailwind</span>
      </footer>
    </div>
  );
}

export default App;
