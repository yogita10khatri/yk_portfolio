import { useEffect, useRef, useState, type FormEvent, type PropsWithChildren } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUp,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Download,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Send,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import portraitImg from "@/assets/photo1-hd.jpg";
import aboutPortraitImg from "@/assets/about-portrait.jpg";
import resumeAsset from "@/assets/yogita-resume.pdf.asset.json";
import HeroScene from "@/components/portfolio/HeroScene";
import {
  credentials,
  education,
  experience,
  navigationItems,
  projects,
  skillGroups,
} from "@/components/portfolio/portfolio-data";

function Reveal({
  children,
  className,
  delay = 0,
}: PropsWithChildren<{ className?: string; delay?: number }>) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 36, scale: 0.97, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

function useSpotlight() {
  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        ".project-card, .skill-group, .portrait-frame",
      );
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      target.style.setProperty("--mx", `${x * 100}%`);
      target.style.setProperty("--my", `${y * 100}%`);
      target.style.setProperty("--rx", `${(0.5 - y) * 6}deg`);
      target.style.setProperty("--ry", `${(x - 0.5) * 6}deg`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
}

function ProjectPreview({ id }: { id: string }) {
  return (
    <div className={`project-preview project-preview--${id}`} aria-hidden="true">
      <div className={`preview-window preview-${id}`}>
        <div className="preview-bar">
          <i />
          <i />
          <i />
        </div>
        {id === "splitpay" && (
          <div className="preview-canvas">
            <div>
              <span className="preview-line preview-line--short" />
              <span className="preview-line preview-line--long" />
              <span className="preview-line preview-line--mid" />
              <span className="preview-line preview-line--long" />
            </div>
            <div className="preview-amount">÷</div>
          </div>
        )}
        {id === "retail" && (
          <div className="preview-canvas">
            <div className="retail-product">
              <Sparkles size={19} />
            </div>
            <div className="retail-product">
              <Sparkles size={23} />
            </div>
            <div className="retail-product">
              <Sparkles size={18} />
            </div>
          </div>
        )}
        {id === "medical" && (
          <div className="preview-canvas">
            <div className="medical-mark">
              <PlusMark />
            </div>
          </div>
        )}
        {id === "events" && (
          <div className="preview-canvas">
            <div className="event-timeline-preview">
              <span />
              <span />
              <span />
            </div>
          </div>
        )}
        {id === "social" && (
          <div className="preview-canvas">
            <div className="social-bubbles">
              <span>◎</span>
              <span>f</span>
              <span>𝕏</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function PlusMark() {
  return (
    <span aria-hidden="true" className="plus-mark">
      +
    </span>
  );
}

export default function PortfolioPage() {
  useSpotlight();
  const pageRef = useRef<HTMLElement>(null);
  const [lightMode, setLightMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [roleIndex, setRoleIndex] = useState(0);
  const [submissionState, setSubmissionState] = useState<"idle" | "sent">("idle");
  const shouldReduceMotion = useReducedMotion();
  const roles = ["Software Developer", "Backend Engineer", "Creative Technologist"];

  useEffect(() => {
    const sections = navigationItems
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-22% 0px -62% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, roles.length]);

  useEffect(() => {
    if (shouldReduceMotion || !pageRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.fromTo(
        ".experience-entry",
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.68,
          stagger: 0.16,
          ease: "power2.out",
          scrollTrigger: { trigger: ".timeline-list", start: "top 82%", once: true },
        },
      );
    }, pageRef);
    return () => context.revert();
  }, [shouldReduceMotion]);

  async function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const senderName = String(formData.get("name") ?? "").trim();
    const senderEmail = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    const subject = encodeURIComponent(`Portfolio contact from ${senderName}`);
    const body = encodeURIComponent(`Name: ${senderName}\nEmail: ${senderEmail}\n\n${message}`);
    window.location.href = `mailto:yogitaawork@gmail.com?subject=${subject}&body=${body}`;
    form.reset();
    setSubmissionState("sent");
  }

  return (
    <main ref={pageRef} className={`portfolio-shell${lightMode ? " portfolio-light" : ""}`}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <header className="site-header">
        <div className="site-header-inner">
          <a
            className="wordmark"
            href="#home"
            aria-label="Yogita Khatri home"
            onClick={() => setMenuOpen(false)}
          >
            <span className="wordmark-mark">YK</span>
            <span>Yogita Khatri</span>
          </a>
          <nav aria-label="Main navigation" className={`nav-links${menuOpen ? " is-open" : ""}`}>
            {navigationItems.map((item) => (
              <a
                key={item.id}
                className="nav-link"
                href={`#${item.id}`}
                aria-current={activeSection === item.id ? "location" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <Button asChild variant="outline" className="header-contact">
              <a href="#contact">
                Let’s talk <ArrowUpRightIcon />
              </a>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="theme-toggle"
              aria-label={`Switch to ${lightMode ? "dark" : "light"} theme`}
              title={`Switch to ${lightMode ? "dark" : "light"} theme`}
              onClick={() => setLightMode((value) => !value)}
            >
              {lightMode ? <Moon size={17} /> : <Sun size={17} />}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="menu-toggle"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="portfolio-navigation"
              onClick={() => setMenuOpen((value) => !value)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </Button>
          </div>
        </div>
        <span className="sr-only" id="portfolio-navigation">
          Portfolio navigation
        </span>
      </header>

      <ScrollProgress />
      <div id="main-content">
        <section id="home" className="hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <motion.div
              className="hero-eyebrow eyebrow"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <span className="status-dot" aria-hidden="true" />
              Building with curiosity · Jodhpur, India
            </motion.div>
            <motion.h1
              id="hero-title"
              className="hero-title"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.08 }}
            >
              Hey, I’m
              <span className="hero-title-accent">Yogita Khatri.</span>
            </motion.h1>
            <div className="hero-role" aria-live="polite">
              <span className="hero-role-divider" aria-hidden="true" />
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={roles[roleIndex]}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 7 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? {} : { opacity: 0, y: -7 }}
                  transition={{ duration: 0.25 }}
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
            <p className="hero-intro">
              I turn ideas into meaningful digital experiences through code, creativity, and
              technology.
            </p>
            <div className="hero-actions">
              <Button asChild className="button-primary">
                <a href="#projects">
                  Explore my work <ArrowDownRight size={16} />
                </a>
              </Button>
              <Button asChild variant="outline" className="button-secondary">
                <a href={resumeAsset.url} download={resumeAsset.original_filename}>
                  Download resume <Download size={15} />
                </a>
              </Button>
            </div>
            <div className="hero-socials" aria-label="Social links">
              <a
                className="social-link"
                href="https://linkedin.com/in/yogita20"
                target="_blank"
                rel="noreferrer"
                aria-label="Yogita Khatri on LinkedIn"
              >
                <Linkedin size={17} />
              </a>
              <a
                className="social-link"
                href="mailto:yogita20khatri@gmail.com"
                aria-label="Email Yogita Khatri"
              >
                <Mail size={17} />
              </a>
              <span className="hero-social-caption">Let’s connect</span>
            </div>
          </div>
          <div className="hero-art">
            <span className="scene-index">
              <strong>01</strong> / CREATIVE SYSTEMS
            </span>
            <HeroScene lightMode={lightMode} />
            <div className="portrait-seal">
              <img src={portraitImg} alt="Portrait of Yogita Khatri" />
            </div>
          </div>
        </section>

        <section
          id="about"
          className="section-band section-band--alt"
          aria-labelledby="about-title"
        >
          <div className="section-wrap">
            <Reveal className="section-heading">
              <div>
                <span className="section-kicker">01 / A little about me</span>
                <h2 id="about-title" className="section-title">
                  Curious by nature.
                  <br />
                  <em>Engineer at heart.</em>
                </h2>
              </div>
              <p className="section-summary">
                A computer applications graduate working across backend engineering, responsive web
                experiences, and the classroom.
              </p>
            </Reveal>
            <div className="about-layout">
              <Reveal className="about-portrait" delay={0.06}>
                <figure className="portrait-frame">
                  <img src={aboutPortraitImg} alt="Portrait of Yogita Khatri" />
                  <figcaption className="portrait-caption">
                    <span className="portrait-name">Yogita Khatri</span>
                    <span className="portrait-place">Jodhpur, Rajasthan</span>
                  </figcaption>
                </figure>
              </Reveal>
              <div className="about-right">
                <Reveal className="about-copy" delay={0.08}>
                  <p>
                    I’m an <strong>MCA graduate</strong> with a foundation in software development,
                    backend engineering, and web technologies. I’ve built RESTful APIs, worked with
                    microservices, and crafted modern web interfaces.
                  </p>
                  <p>
                    Today, I teach computer science and application subjects as an{" "}
                    <strong>Assistant Professor</strong>, while mentoring students through hands-on
                    labs and software projects.
                  </p>
                  <p>
                    I’m also expanding into <strong>Web3 and Solidity</strong>, bringing the same
                    curiosity to smart contracts that I bring to every new system I build.
                  </p>
                  <div className="about-note">
                    <Sparkles size={16} /> Focused on thoughtful software, clear collaboration, and
                    learning in public.
                  </div>
                </Reveal>
                <Reveal className="about-facts" delay={0.16}>
                  <article className="fact-item">
                    <span className="fact-index">01 · EDUCATION</span>
                    <h3 className="fact-title">MCA graduate</h3>
                    <span className="fact-detail">JIET Group of Institutions · 2025</span>
                  </article>
                  <article className="fact-item">
                    <span className="fact-index">02 · ENGINEERING</span>
                    <h3 className="fact-title">Java & APIs</h3>
                    <span className="fact-detail">Backend systems · Microservices</span>
                  </article>
                  <article className="fact-item">
                    <span className="fact-index">03 · TEACHING</span>
                    <h3 className="fact-title">Assistant Professor</h3>
                    <span className="fact-detail">Mentoring through projects and labs</span>
                  </article>
                  <article className="fact-item">
                    <span className="fact-index">04 · EXPLORING</span>
                    <h3 className="fact-title">Web3 & Solidity</h3>
                    <span className="fact-detail">Currently learning smart contracts</span>
                  </article>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section-band" aria-labelledby="skills-title">
          <div className="section-wrap">
            <Reveal className="section-heading">
              <div>
                <span className="section-kicker">02 / Tools of the trade</span>
                <h2 id="skills-title" className="section-title">
                  A versatile
                  <br />
                  <em>toolkit.</em>
                </h2>
              </div>
              <p className="section-summary">
                Technologies and practices I’ve used in my work, projects, and ongoing learning.
              </p>
            </Reveal>
            <div className="skills-grid">
              {skillGroups.map((group, index) => {
                const Icon = group.icon;
                return (
                  <Reveal key={group.name} className="skill-group" delay={index * 0.04}>
                    <div className="skill-group-head">
                      <Icon size={17} />
                      <h3>{group.name}</h3>
                    </div>
                    <div className="skill-tags">
                      {group.items.map((skill) => (
                        <span
                          className={`skill-tag${skill.learning ? " skill-tag--learning" : ""}`}
                          key={skill.name}
                        >
                          {skill.name}
                          {skill.learning ? " · learning" : ""}
                        </span>
                      ))}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section
          id="projects"
          className="section-band section-band--alt"
          aria-labelledby="projects-title"
        >
          <div className="section-wrap">
            <Reveal className="section-heading">
              <div>
                <span className="section-kicker">03 / Selected work</span>
                <h2 id="projects-title" className="section-title">
                  Ideas made
                  <br />
                  <em>tangible.</em>
                </h2>
              </div>
              <p className="section-summary">
                A selection of web, desktop, and academic projects — each one opens in a live site
                or its source code.
              </p>
            </Reveal>
            <div className="projects-grid">
              {projects.map((project, index) => (
                <Reveal key={project.id} className="project-card" delay={(index % 3) * 0.06}>
                  <ProjectPreview id={project.id} />
                  <div className="project-content">
                    <div className="project-meta">
                      <span className="project-category">{project.category}</span>
                      <span className="project-number">{project.number} / 05</span>
                    </div>
                    <h3 className="project-title">{project.name}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="project-tech" aria-label="Technologies and focus areas">
                      {project.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>
                    {(project.live || project.repo) && (
                      <div className="project-links">
                        {project.live && (
                          <a
                            className="project-link"
                            href={project.live}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <ExternalLink size={12} aria-hidden="true" /> Live site
                          </a>
                        )}
                        {project.repo && (
                          <a
                            className="project-link"
                            href={project.repo}
                            target="_blank"
                            rel="noreferrer"
                          >
                            <Github size={12} aria-hidden="true" /> Source code
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="section-band" aria-labelledby="experience-title">
          <div className="section-wrap">
            <Reveal className="section-heading">
              <div>
                <span className="section-kicker">04 / Where I’ve been</span>
                <h2 id="experience-title" className="section-title">
                  Work &amp;
                  <br />
                  <em>experience.</em>
                </h2>
              </div>
              <p className="section-summary">
                From building ERP software to guiding students through their first lines of code.
              </p>
            </Reveal>
            <div className="timeline-list">
              {experience.map((item) => (
                <article className="experience-entry" key={item.role}>
                  <span className="timeline-mark" aria-hidden="true" />
                  <div className="experience-date">{item.dates}</div>
                  <div>
                    <h3 className="experience-role">{item.role}</h3>
                    <p className="experience-company">{item.company}</p>
                    <ul className="experience-details">
                      {item.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="education"
          className="section-band section-band--alt"
          aria-labelledby="education-title"
        >
          <div className="section-wrap">
            <Reveal className="section-heading">
              <div>
                <span className="section-kicker">05 / Learning, always</span>
                <h2 id="education-title" className="section-title">
                  Education &amp;
                  <br />
                  <em>recognition.</em>
                </h2>
              </div>
              <p className="section-summary">
                A strong academic foundation, complemented by certification and research
                presentation.
              </p>
            </Reveal>
            <div className="education-grid">
              {education.map((item) => (
                <Reveal key={item.degree} className="education-item">
                  <span className="education-year">{item.year}</span>
                  <h3 className="education-degree">{item.degree}</h3>
                  <p className="education-school">{item.school}</p>
                  {item.score && <span className="education-score">Score · {item.score}</span>}
                </Reveal>
              ))}
            </div>
            <div className="credentials-grid" aria-label="Certifications and achievements">
              {credentials.map((credential) => (
                <Reveal className="credential-item" key={credential}>
                  <GraduationCap size={17} />
                  <span>{credential}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact-band" aria-labelledby="contact-title">
          <div className="section-wrap contact-layout">
            <Reveal>
              <span className="section-kicker">06 / Start a conversation</span>
              <h2 id="contact-title" className="contact-title">
                Let’s build
                <br />
                <em>something amazing</em>
                <br />
                together.
              </h2>
              <p className="contact-copy">
                Have a project, opportunity, or idea you’d like to talk about? I’d love to hear from
                you.
              </p>
              <div className="contact-details">
                <a className="contact-detail" href="mailto:yogita20khatri@gmail.com">
                  <Mail size={16} /> yogita20khatri@gmail.com
                </a>
                <a className="contact-detail" href="tel:+919024968115">
                  <Phone size={16} /> +91 90249 68115
                </a>
                <a
                  className="contact-detail"
                  href="https://linkedin.com/in/yogita20"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin size={16} /> linkedin.com/in/yogita20
                </a>
                <span className="contact-detail">
                  <MapPin size={16} /> Jodhpur, Rajasthan, India
                </span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <form className="contact-form" onSubmit={handleContactSubmit}>
                <div className="form-field">
                  <label htmlFor="contact-name">Your name</label>
                  <input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    placeholder="Name"
                    maxLength={120}
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="contact-email">Your email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    maxLength={320}
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="contact-message">Your message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Tell me a little about it…"
                    maxLength={5000}
                    required
                  />
                </div>
                <Button type="submit" className="button-primary">
                  Send message <Send size={15} />
                </Button>
                <p
                  className="form-feedback form-feedback--success"
                  role="status"
                  aria-live="polite"
                >
                  {submissionState === "sent" ? "Thank you — your message has been received." : ""}
                </p>
              </form>
            </Reveal>
          </div>
        </section>
      </div>

      <footer className="footer">
        <div className="section-wrap footer-inner">
          <span>© {new Date().getFullYear()} Yogita Khatri</span>
          <a className="footer-top" href="#home">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </footer>
    </main>
  );
}

function ArrowUpRightIcon() {
  return <ArrowRight size={14} aria-hidden="true" />;
}
