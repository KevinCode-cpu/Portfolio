import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useInView,
  animate,
} from "motion/react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowDown,
  ArrowUp,
  Sun,
  Moon,
  Menu,
  X,
  Github,
  Linkedin,
  Code2,
  Mail,
  MapPin,
  FileText,
  Download,
  ChevronDown,
  Sparkles,
  Terminal,
  Cpu,
  Layers,
  Database,
  Braces,
  Wrench,
  BookOpen,
} from "lucide-react";
import portrait from "../../assets/satyam-portrait.asset.json";
import { projects, skills, socialLinks, resumeOptions } from "../../data/portfolio";

const nav = ["Home", "About", "Skills", "Projects", "Achievements", "Contact"];
const icons = [Braces, Terminal, Cpu, Sparkles, Layers, Database, BookOpen, Wrench];
const socialIcons = [Github, Linkedin, Code2, Mail];
const illustrations = import.meta.glob<{ default: { url: string } }>(
  "../../assets/*-illustration.asset.json",
  { eager: true },
);
function illustration(id: string) {
  return illustrations[`../../assets/${id}-illustration.asset.json`]?.default.url;
}
function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduced ? 0 : 0.65 }}
    >
      {children}
    </motion.div>
  );
}
function Counter({
  value,
  suffix = "",
  decimals = 0,
}: {
  value: number;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!seen || !ref.current) return;
    const node = ref.current;
    const control = animate(0, value, {
      duration: reduced ? 0 : 1.4,
      onUpdate: (v) => {
        node.textContent = v.toFixed(decimals) + suffix;
      },
    });
    return () => control.stop();
  }, [seen, value, suffix, decimals, reduced]);
  return (
    <span ref={ref}>
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}
function SectionHeading({
  number,
  label,
  title,
  text,
}: {
  number: string;
  label: string;
  title: string;
  text?: string;
}) {
  return (
    <Reveal className="section-heading">
      <div className="eyebrow">
        <span>{number}</span> {label}
      </div>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </Reveal>
  );
}
function ResumeMenu() {
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [placement, setPlacement] = useState<"up" | "down">("down");
  const [offsetX, setOffsetX] = useState(0);
  const [focusFirst, setFocusFirst] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: KeyboardEvent | PointerEvent) => {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const place = () => {
      const rect = trigger.current?.getBoundingClientRect();
      if (!rect) return;
      const height = panel.current?.offsetHeight ?? 240;
      const width = panel.current?.offsetWidth ?? 360;
      setPlacement(window.innerHeight - rect.bottom < height + 24 ? "up" : "down");
      const spill = rect.left + width - (window.innerWidth - 20);
      setOffsetX(spill > 0 ? -spill : 0);
    };
    place();
    const measured = requestAnimationFrame(place);
    window.addEventListener("resize", place);
    return () => {
      cancelAnimationFrame(measured);
      window.removeEventListener("resize", place);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    panel.current?.scrollIntoView({ block: "nearest" });
  }, [open, placement]);

  useEffect(() => {
    if (!open || !focusFirst) return;
    setFocusFirst(false);
    focusOption(1);
  }, [open, focusFirst]);

  function focusOption(offset: number) {
    const items = Array.from(
      wrapper.current?.querySelectorAll<HTMLAnchorElement>(".resume-option-main") ?? [],
    );
    if (!items.length) return;
    const current = items.indexOf(document.activeElement as HTMLAnchorElement);
    const next = items[(current + offset + items.length) % items.length];
    next?.focus();
  }

  return (
    <div
      className="resume-menu"
      ref={wrapper}
      onKeyDown={(event) => {
        if (!open) return;
        if (event.key === "ArrowDown") {
          event.preventDefault();
          focusOption(1);
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          focusOption(-1);
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        className="button outline-button resume-trigger"
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls="resume-options"
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown") {
            event.preventDefault();
            setOpen(true);
            setFocusFirst(true);
          }
        }}
      >
        Resume
        <motion.span
          className="resume-caret"
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: reduced ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <ChevronDown size={16} />
        </motion.span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id="resume-options"
            ref={panel}
            className={`resume-panel resume-panel-${placement}`}
            style={{ left: offsetX }}
            role="group"
            aria-label="Resume options"
            initial={{ opacity: 0, y: placement === "up" ? 10 : -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: placement === "up" ? 10 : -10, scale: 0.98 }}
            transition={{ duration: reduced ? 0 : 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="resume-panel-label">CHOOSE A RESUME</span>
            {resumeOptions.map((resume) => (
              <div className="resume-option" key={resume.id}>
                <a
                  className="resume-option-main"
                  href={resume.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                >
                  <span className="resume-option-icon">
                    <FileText size={18} />
                  </span>
                  <span className="resume-option-text">
                    <strong>{resume.name}</strong>
                    <span>{resume.description}</span>
                  </span>
                  <ArrowUpRight size={15} />
                </a>
                <a
                  className="resume-option-download"
                  href={resume.url}
                  download={resume.file}
                  aria-label={`Download ${resume.name} resume as PDF`}
                  onClick={() => setOpen(false)}
                >
                  <Download size={15} />
                </a>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
export default function Portfolio() {
  const [dark, setDark] = useState(false);
  const [ready, setReady] = useState(false);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("Home");
  const [year, setYear] = useState(2026);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  useEffect(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("satyam-theme");
    } catch {
      /* browser storage can be blocked */
    }
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = (next: boolean) => {
      setDark(next);
      document.documentElement.classList.toggle("dark", next);
    };
    apply(saved ? saved === "dark" : media.matches);
    setReady(true);
    setYear(new Date().getFullYear());
    const followSystem = (e: MediaQueryListEvent) => {
      if (!saved) apply(e.matches);
    };
    media.addEventListener("change", followSystem);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            const name = nav.find((n) => n.toLowerCase() === entry.target.id);
            if (name) setActive(name);
          }
      },
      { rootMargin: "-15% 0px -65% 0px" },
    );
    for (const name of nav) {
      const section = document.getElementById(name.toLowerCase());
      if (section) observer.observe(section);
    }
    return () => {
      observer.disconnect();
      media.removeEventListener("change", followSystem);
    };
  }, []);
  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("satyam-theme", next ? "dark" : "light");
    } catch {
      /* keep theme for this visit */
    }
  }
  return (
    <div className="portfolio">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <header className="site-header">
        <div className="header-inner">
          <a href="#home" className="wordmark" aria-label="Satyam Verma home">
            <span className="monogram">
              sv<span>.</span>
            </span>
            <span className="wordmark-name">
              Satyam Verma<span className="wordmark-dot">.</span>
            </span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {nav.map((name) => (
              <a
                key={name}
                href={`#${name.toLowerCase()}`}
                className={active === name ? "active" : ""}
                aria-current={active === name ? "location" : undefined}
              >
                {name}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            {ready && (
              <button
                className="icon-button"
                onClick={toggleTheme}
                aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
              >
                {dark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            )}
            <button
              className="icon-button mobile-menu-button"
              aria-label={menu ? "Close navigation" : "Open navigation"}
              aria-expanded={menu}
              aria-controls="mobile-nav"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        {menu && (
          <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">
            {nav.map((name) => (
              <a key={name} href={`#${name.toLowerCase()}`} onClick={() => setMenu(false)}>
                {name}
                <ArrowUpRight size={16} />
              </a>
            ))}
          </nav>
        )}
      </header>
      <main id="main">
        <section id="home" className="hero section-wrap">
          <div className="hero-copy">
            <Reveal>
              <div className="availability">
                <span /> Open to internships and opportunities
              </div>
              <div className="hero-intro">HELLO, WORLD. I'M</div>
              <h1>
                Satyam
                <br />
                Verma<span className="accent-dot">.</span>
              </h1>
              <p className="hero-role">
                Aspiring Software <span>&</span>
                <br className="small-break" /> AI Engineer
              </p>
              <p className="hero-description">
                A pre-final year CSE undergraduate at <strong>BIT Mesra</strong>, specializing in AI
                & ML. I build intelligent applications and turn complex problems into practical
                software.
              </p>
              <div className="hero-buttons">
                <a className="button primary-button" href="#projects">
                  Explore My Work
                  <ArrowUpRight size={18} />
                </a>
                <ResumeMenu />
              </div>
              <div className="hero-socials">
                {socialLinks.map((link, i) => {
                  const Icon = socialIcons[i] ?? Mail;
                  return (
                    <a
                      key={link.name}
                      href={link.url}
                      aria-label={link.name}
                      {...(link.name !== "Email"
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
                <span className="social-divider" />
                <span>LET'S CONNECT</span>
              </div>
            </Reveal>
          </div>
          <Reveal className="hero-visual">
            <div className="photo-outline" />
            <div className="portrait-frame">
              <img
                src={portrait.url}
                width={768}
                height={1536}
                fetchPriority="high"
                alt="Satyam Verma seated in a peach suit"
              />
              <div className="portrait-caption">
                <span>BASED IN INDIA</span>
                <span>
                  <MapPin size={12} /> Ranchi, Jharkhand
                </span>
              </div>
            </div>
            <div className="photo-note">
              <span className="note-icon">
                <Code2 size={20} />
              </span>
              <div>
                Built with curiosity.
                <br />
                <span>Driven by possibility.</span>
              </div>
            </div>
            <span className="photo-side-label">SOFTWARE × INTELLIGENCE</span>
          </Reveal>
          <div className="hero-bottom">
            <a href="#about">
              <ArrowDown size={15} /> SCROLL TO EXPLORE
            </a>
            <span>THINK. BUILD. ITERATE.</span>
          </div>
        </section>
        <div className="discipline-strip">
          <div>
            SOFTWARE ENGINEERING<span>✳</span>FULL STACK DEVELOPMENT<span>✳</span>ARTIFICIAL
            INTELLIGENCE<span>✳</span>GENERATIVE & AGENTIC AI
          </div>
        </div>
        <section id="about" className="section-wrap about-section">
          <SectionHeading
            number="01"
            label="THE PERSON BEHIND THE CODE"
            title="A little about me."
          />
          <div className="about-grid">
            <Reveal>
              <p className="about-lead">
                Curious by nature.
                <br />
                An engineer in the making.
              </p>
              <p className="about-location">
                <MapPin size={15} /> BIT Mesra · Ranchi, India
              </p>
            </Reveal>
            <Reveal className="about-body">
              <p>
                I'm currently in my pre-final year at Birla Institute of Technology, Mesra, pursuing
                a Bachelor of Technology in Computer Science and Engineering with a specialization
                in Artificial Intelligence and Machine Learning.
              </p>
              <p>
                My interests live at the intersection of software engineering and artificial
                intelligence. I enjoy developing end-to-end applications, designing backend systems
                and exploring modern Generative AI architectures.
              </p>
              <p>
                Alongside building projects, I'm sharpening my skills in Data Structures and
                Algorithms, CS fundamentals and System Design. My goal? Reliable, intelligent
                software that makes a real difference.
              </p>
            </Reveal>
          </div>
          <Reveal className="stats">
            <div>
              <strong>
                <Counter value={600} suffix="+" />
              </strong>
              <span>DSA PROBLEMS SOLVED</span>
            </div>
            <div>
              <strong>
                <Counter value={5} decimals={0} />
                <span className="stat-prefix"> </span>
              </strong>
              <span>MAJOR PROJECTS</span>
            </div>
            <div>
              <strong>
                <Counter value={8.61} decimals={2} />
              </strong>
              <span>CURRENT CGPA</span>
            </div>
            <div className="stats-note">
              <Sparkles size={23} />
              <p>
                Always learning.
                <br />
                Always building.
              </p>
            </div>
          </Reveal>
        </section>
        <section id="skills" className="skills-section">
          <div className="section-wrap">
            <SectionHeading
              number="02"
              label="MY TECHNICAL TOOLKIT"
              title="The tools behind the ideas."
              text="A growing toolkit for building thoughtful software and intelligent systems."
            />
            <div className="skill-list">
              {skills.map(([label, ...items], i) => {
                const Icon = icons[i] ?? Code2;
                return (
                  <Reveal className="skill-row" key={label}>
                    <div className="skill-title">
                      <Icon size={20} />
                      <h3>{label}</h3>
                    </div>
                    <div className="skill-items">
                      {items.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
        <section id="projects" className="section-wrap projects-section">
          <SectionHeading
            number="03"
            label="IDEAS INTO REALITY"
            title="Selected work."
            text="Five projects exploring software engineering, artificial intelligence and real-world problem solving."
          />
          <div className="projects-list">
            {projects.map((project, i) => (
              <Reveal key={project.id} className={`project-showcase ${i % 2 ? "reverse" : ""}`}>
                <div className="project-art">
                  <div className="art-topline">
                    <span>PROJECT / 0{i + 1}</span>
                    <ArrowUpRight size={18} />
                  </div>
                  {illustration(project.id) ? (
                    <img
                      src={illustration(project.id)}
                      alt={project.alt}
                      width={1536}
                      height={960}
                      loading="lazy"
                    />
                  ) : (
                    <div className="art-pending">
                      <Layers size={40} />
                      <span>Conceptual illustration in progress</span>
                    </div>
                  )}
                  <div className="art-bottomline">
                    <span>{project.name}</span>
                    <span>CONCEPTUAL ILLUSTRATION</span>
                  </div>
                </div>
                <div className="project-copy">
                  <div className="project-category">{project.category}</div>
                  <h3>
                    {project.name}
                    <span className="project-number">0{i + 1}</span>
                  </h3>
                  <h4>{project.title}</h4>
                  <p>{project.description}</p>
                  <ul>
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                  <div className="tech-badges">
                    {project.stack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  <a
                    className="project-link"
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.name} project`}
                  >
                    Visit Project
                    <ArrowUpRight size={18} />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
        <section id="education" className="education-section">
          <div className="section-wrap education-grid">
            <SectionHeading
              number="04"
              label="THE JOURNEY SO FAR"
              title="Learning with purpose."
              text="Building strong foundations. Exploring what's next."
            />
            <div className="timeline">
              <Reveal className="timeline-item">
                <div className="timeline-date">
                  2024 — EXPECTED 2028<span className="status-tag">CURRENT</span>
                </div>
                <h3>Birla Institute of Technology, Mesra</h3>
                <p>B.Tech in Computer Science & Engineering</p>
                <p className="text-muted-foreground">
                  Specialization in Artificial Intelligence & Machine Learning
                </p>
                <div className="education-meta">
                  <span>Pre-final Year</span>
                  <span>CGPA: 8.61</span>
                  <span>Ranchi, Jharkhand</span>
                </div>
              </Reveal>
              <Reveal className="timeline-item">
                <div className="timeline-date">2021 — 2023</div>
                <h3>Central Board of Secondary Education</h3>
                <p>Class 12: 90% · Class 10: 76%</p>
                <p className="text-muted-foreground">Ramgarh, Jharkhand</p>
              </Reveal>
            </div>
          </div>
        </section>
        <section id="achievements" className="section-wrap achievements-section">
          <SectionHeading
            number="05"
            label="SMALL WINS. STRONG FOUNDATIONS."
            title="Progress, one challenge at a time."
          />
          <div className="achievements-grid">
            <Reveal className="achievement">
              <Code2 size={26} />
              <h3>
                600<span>+</span>
              </h3>
              <h4>DSA Problems Solved</h4>
              <p>
                Over 600 problems on LeetCode. Every challenge is another step toward sharper
                algorithmic thinking.
              </p>
              <a href={socialLinks[2]?.url} target="_blank" rel="noopener noreferrer">
                View LeetCode Profile
                <ArrowUpRight size={17} />
              </a>
            </Reveal>
            <Reveal className="achievement">
              <Sparkles size={26} />
              <h3 className="sih-title">
                SIH<span> /</span>
              </h3>
              <h4>Smart India Hackathon</h4>
              <p>
                Qualified for the Institute Level Round — an opportunity to collaborate, think
                creatively and solve meaningful problems.
              </p>
              <span className="achievement-footnote">INSTITUTE-LEVEL QUALIFICATION</span>
            </Reveal>
          </div>
        </section>
        <section id="contact" className="section-wrap contact-section">
          <Reveal>
            <div className="eyebrow">
              <span>06</span> WHAT'S NEXT?
            </div>
            <div className="contact-heading">
              <h2>
                Let's build something
                <br />
                <span>meaningful.</span>
              </h2>
              <div className="contact-arrow">
                <ArrowUpRight size={80} strokeWidth={1} />
              </div>
            </div>
            <div className="contact-bottom">
              <p>
                Open to internships, software engineering opportunities, AI/ML roles and meaningful
                technical collaborations.
              </p>
              <a className="contact-email" href="mailto:satyamvr33@gmail.com">
                satyamvr33@gmail.com
                <ArrowUpRight size={22} />
              </a>
            </div>
            <div className="contact-socials">
              {socialLinks.slice(0, 3).map((link) => (
                <a href={link.url} key={link.name} target="_blank" rel="noopener noreferrer">
                  {link.name}
                  <ArrowUpRight size={15} />
                </a>
              ))}
            </div>
          </Reveal>
        </section>
      </main>
      <footer className="site-footer section-wrap">
        <div>
          <a href="#home" className="footer-name">
            Satyam Verma<span>.</span>
          </a>
          <p>Aspiring Software & AI Engineer</p>
        </div>
        <span>© {year} Satyam Verma</span>
        <a href="#home" className="back-top">
          Back to top
          <ArrowUp size={16} />
        </a>
      </footer>
    </div>
  );
}
