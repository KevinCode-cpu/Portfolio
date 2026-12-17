import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
  animate,
  type Variants,
} from "motion/react";
import {
  ArrowUpRight,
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
  Copy,
  Check,
} from "lucide-react";
import portrait from "../../assets/satyam-portrait.asset.json";
import { projects, skills, socialLinks, resumeOptions } from "../../data/portfolio";

const nav = ["Home", "About", "Skills", "Projects", "Achievements", "Contact"];
const email = "satyamvr33@gmail.com";
const icons = [Braces, Terminal, Cpu, Sparkles, Layers, Database, BookOpen, Wrench];
const socialIcons = [Github, Linkedin, Code2, Mail];
const illustrations = import.meta.glob<{ default: { url: string } }>(
  "../../assets/*-illustration.asset.json",
  { eager: true },
);
function illustration(id: string) {
  return illustrations[`../../assets/${id}-illustration.asset.json`]?.default.url;
}

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];
const maskEase: [number, number, number, number] = [0.77, 0, 0.18, 1];
const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};
const group: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.04 } },
};
const chips: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.035 } } };
const chip: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease } },
};
const once = { once: true, amount: 0.12 };

/* Every element that starts hidden carries data-rv, so reduced-motion and no-script
   styles can force it visible. */
function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      data-rv
      className={className}
      variants={rise}
      initial="hidden"
      whileInView="show"
      viewport={once}
    >
      {children}
    </motion.div>
  );
}
function Stagger({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={group}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.08 }}
    >
      {children}
    </motion.div>
  );
}
function Item({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.div data-rv className={className} variants={rise}>
      {children}
    </motion.div>
  );
}
function Magnetic({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });
  return (
    <motion.span
      className="magnetic"
      style={{ x: sx, y: sy }}
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - (rect.left + rect.width / 2)) * 0.22);
        y.set((event.clientY - (rect.top + rect.height / 2)) * 0.22);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}
function SwapArrow({ size = 18 }: { size?: number }) {
  return (
    <span className="arrow-swap" aria-hidden="true">
      <ArrowUpRight size={size} />
      <ArrowUpRight size={size} />
    </span>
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
function ProjectNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const label = String(value).padStart(2, "0");
  useEffect(() => {
    if (!seen || !ref.current || reduced) return;
    const node = ref.current;
    const control = animate(0, value, {
      duration: 0.35 + value * 0.15,
      ease: "easeOut",
      onUpdate: (v) => {
        node.textContent = String(Math.round(v)).padStart(2, "0");
      },
    });
    return () => {
      control.stop();
      node.textContent = label;
    };
  }, [seen, value, reduced, label]);
  return (
    <span ref={ref} className="project-number" aria-hidden="true">
      {label}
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
    <Stagger className="section-heading">
      <Item className="eyebrow">
        <span>{number}</span> {label}
      </Item>
      <motion.h2 data-rv variants={rise}>
        {title}
      </motion.h2>
      {text && (
        <motion.p data-rv variants={rise}>
          {text}
        </motion.p>
      )}
    </Stagger>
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
      const rect = wrapper.current?.getBoundingClientRect();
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
      <Magnetic>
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
            transition={{ duration: reduced ? 0 : 0.32, ease }}
          >
            <ChevronDown size={16} />
          </motion.span>
        </button>
      </Magnetic>
      <AnimatePresence>
        {open && (
          <motion.div
            id="resume-options"
            ref={panel}
            className={`resume-panel resume-panel-${placement}`}
            style={{ left: offsetX }}
            role="group"
            aria-label="Resume options"
            initial={{ opacity: 0, y: placement === "up" ? 10 : -10, scale: 0.97 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
              transition: {
                duration: reduced ? 0 : 0.28,
                ease,
                staggerChildren: reduced ? 0 : 0.05,
                delayChildren: reduced ? 0 : 0.05,
              },
            }}
            exit={{
              opacity: 0,
              y: placement === "up" ? 8 : -8,
              scale: 0.98,
              transition: { duration: reduced ? 0 : 0.18, ease: "easeIn" },
            }}
          >
            <span className="resume-panel-label">CHOOSE A RESUME</span>
            {resumeOptions.map((resume) => (
              <motion.div
                className="resume-option"
                key={resume.id}
                initial={{ opacity: 0, y: reduced ? 0 : 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduced ? 0 : 0.3, ease }}
              >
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
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
type Project = (typeof projects)[number];
function ProjectShowcase({
  project,
  index,
  parallax,
}: {
  project: Project;
  index: number;
  parallax: boolean;
}) {
  const art = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: art, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-4.5%", "4.5%"]);
  const flip = index % 2 === 1;
  const src = illustration(project.id);
  const mask: Variants = {
    hidden: { clipPath: flip ? "inset(0% 0% 0% 100%)" : "inset(0% 100% 0% 0%)" },
    show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.15, ease: maskEase } },
  };
  return (
    <motion.article
      className={`project-showcase ${flip ? "reverse" : ""}`}
      variants={group}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.18 }}
    >
      <motion.div data-rv className="project-art" variants={rise}>
        <div className="art-topline">
          <span>PROJECT / 0{index + 1}</span>
          <ArrowUpRight size={18} />
        </div>
        <motion.div data-rv className="art-media" ref={art} variants={mask}>
          {src ? (
            <div className="art-zoom">
              <motion.img
                src={src}
                alt={project.alt}
                width={1536}
                height={960}
                loading="lazy"
                decoding="async"
                {...(parallax ? { style: { y, scale: 1.12 } } : {})}
              />
            </div>
          ) : (
            <div className="art-pending">
              <Layers size={40} />
              <span>Conceptual illustration in progress</span>
            </div>
          )}
        </motion.div>
        <div className="art-bottomline">
          <span>{project.name}</span>
          <span>CONCEPTUAL ILLUSTRATION</span>
        </div>
      </motion.div>
      <div className="project-copy">
        <Item className="project-category">{project.category}</Item>
        <motion.h3 data-rv variants={rise}>
          {project.name}
          <ProjectNumber value={index + 1} />
        </motion.h3>
        <motion.h4 data-rv variants={rise}>
          {project.title}
        </motion.h4>
        <motion.p data-rv variants={rise}>
          {project.description}
        </motion.p>
        <motion.ul data-rv variants={rise}>
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </motion.ul>
        <motion.div className="tech-badges" variants={chips}>
          {project.stack.map((tech) => (
            <motion.span data-rv key={tech} variants={chip} whileHover={{ y: -2 }}>
              {tech}
            </motion.span>
          ))}
        </motion.div>
        <Item>
          <a
            className="project-link"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${project.name} project`}
          >
            Visit Project
            <SwapArrow />
          </a>
        </Item>
      </div>
    </motion.article>
  );
}
export default function Portfolio() {
  const [dark, setDark] = useState(false);
  const [ready, setReady] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("Home");
  const [year, setYear] = useState(2026);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [parallax, setParallax] = useState(false);
  const [copied, setCopied] = useState(false);
  const portraitRef = useRef<HTMLImageElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress, scrollY } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 40);
    setShowTop(value > 700);
  });

  // The loader stays only until the fonts and the portrait are in, with a short cap.
  useEffect(() => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      setLoaded(true);
    };
    const img = portraitRef.current;
    const imageReady =
      !img || img.complete
        ? Promise.resolve()
        : new Promise<void>((resolve) => {
            img.addEventListener("load", () => resolve(), { once: true });
            img.addEventListener("error", () => resolve(), { once: true });
          });
    const fontsReady = document.fonts
      ? document.fonts.ready.then(() => undefined)
      : Promise.resolve();
    void Promise.all([imageReady, fontsReady]).then(finish, finish);
    const cap = window.setTimeout(finish, 2500);
    return () => window.clearTimeout(cap);
  }, []);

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
    setScrolled(window.scrollY > 40);
    setShowTop(window.scrollY > 700);
    const followSystem = (e: MediaQueryListEvent) => {
      let stored: string | null = null;
      try {
        stored = localStorage.getItem("satyam-theme");
      } catch {
        /* browser storage can be blocked */
      }
      if (!stored) apply(e.matches);
    };
    media.addEventListener("change", followSystem);
    const pointer = window.matchMedia("(hover: hover) and (min-width: 701px)");
    const motionPref = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncParallax = () => setParallax(pointer.matches && !motionPref.matches);
    syncParallax();
    pointer.addEventListener("change", syncParallax);
    motionPref.addEventListener("change", syncParallax);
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
      pointer.removeEventListener("change", syncParallax);
      motionPref.removeEventListener("change", syncParallax);
    };
  }, []);

  useEffect(() => {
    if (!menu) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") setMenu(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menu]);

  function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
    const next = !dark;
    const root = document.documentElement;
    const commit = () => {
      flushSync(() => setDark(next));
      root.classList.toggle("dark", next);
    };
    try {
      localStorage.setItem("satyam-theme", next ? "dark" : "light");
    } catch {
      /* keep theme for this visit */
    }
    if (reduced) {
      commit();
      return;
    }
    const start = (
      document as unknown as {
        startViewTransition?: (update: () => void) => { ready: Promise<void> };
      }
    ).startViewTransition;
    if (typeof start !== "function") {
      // Fallback: a soft cross-fade of colours.
      root.classList.add("theme-fade");
      commit();
      window.setTimeout(() => root.classList.remove("theme-fade"), 520);
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );
    const transition = start.call(document, commit);
    transition.ready
      .then(() => {
        root.animate(
          {
            clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
          },
          {
            duration: 720,
            easing: "cubic-bezier(0.65, 0, 0.35, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => undefined);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const field = document.createElement("textarea");
      field.value = email;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const ok = document.execCommand("copy");
      field.remove();
      if (!ok) return;
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  }

  // In-page links scroll here rather than through a URL hash change, so the scroll is never
  // interrupted by the router restoring a saved position.
  function onAnchorClick(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    const id = link?.getAttribute("href")?.slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    requestAnimationFrame(() => {
      if (id === "home") window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      else target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  }

  const heroState = loaded ? "show" : "hidden";
  return (
    <div className="portfolio" onClick={onAnchorClick}>
      <noscript>
        <style>{`[data-rv]{opacity:1!important;transform:none!important;clip-path:none!important}.loader{display:none!important}`}</style>
      </noscript>
      <AnimatePresence initial={false}>
        {!loaded && (
          <motion.div
            className="loader"
            role="status"
            aria-label="Loading portfolio"
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.5, ease }}
          >
            <div className="loader-mark">
              <svg className="loader-ring" viewBox="0 0 80 80" aria-hidden="true">
                <circle className="loader-track" cx="40" cy="40" r="36" />
                <circle className="loader-arc" cx="40" cy="40" r="36" />
              </svg>
              <span>SV</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <header className={`site-header ${scrolled || menu ? "scrolled" : ""}`}>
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
                className="icon-button theme-toggle"
                onClick={toggleTheme}
                aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={dark ? "sun" : "moon"}
                    className="theme-icon"
                    initial={{ opacity: 0, rotate: reduced ? 0 : -90, scale: reduced ? 1 : 0.5 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: reduced ? 0 : 90, scale: reduced ? 1 : 0.5 }}
                    transition={{ duration: reduced ? 0 : 0.22, ease }}
                  >
                    {dark ? <Sun size={18} /> : <Moon size={18} />}
                  </motion.span>
                </AnimatePresence>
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
        <AnimatePresence initial={false}>
          {menu && (
            <motion.nav
              id="mobile-nav"
              className="mobile-nav"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
              animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
              exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
              transition={{ duration: reduced ? 0 : 0.34, ease }}
            >
              <div className="mobile-nav-inner">
                {nav.map((name, i) => (
                  <motion.a
                    key={name}
                    href={`#${name.toLowerCase()}`}
                    onClick={() => setMenu(false)}
                    initial={{ opacity: 0, x: reduced ? 0 : -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: reduced ? 0 : 0.3,
                      delay: reduced ? 0 : 0.04 * i,
                      ease,
                    }}
                  >
                    {name}
                    <ArrowUpRight size={16} />
                  </motion.a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
      <main id="main">
        <section id="home" className="hero section-wrap">
          <div className="hero-bg" aria-hidden="true">
            <span className="hero-glow" />
            <span className="hero-glow hero-glow-two" />
          </div>
          <motion.div className="hero-copy" variants={group} initial="hidden" animate={heroState}>
            <Item>
              <div className="availability">
                <span /> Open to internships and opportunities
              </div>
            </Item>
            <Item className="hero-intro">HELLO, WORLD. I'M</Item>
            <motion.h1 data-rv variants={rise}>
              Satyam
              <br />
              Verma<span className="accent-dot">.</span>
            </motion.h1>
            <motion.p data-rv className="hero-role" variants={rise}>
              Aspiring Software <span>&</span>
              <br className="small-break" /> AI Engineer
            </motion.p>
            <motion.p data-rv className="hero-description" variants={rise}>
              A pre-final year CSE undergraduate at <strong>BIT Mesra</strong>, specializing in AI &
              ML. I build intelligent applications and turn complex problems into practical
              software.
            </motion.p>
            <Item className="hero-buttons">
              <Magnetic>
                <a className="button primary-button" href="#projects">
                  Explore My Work
                  <SwapArrow />
                </a>
              </Magnetic>
              <ResumeMenu />
            </Item>
            <Item className="hero-socials">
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
            </Item>
          </motion.div>
          <motion.div
            className="hero-visual"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.18 } } }}
            initial="hidden"
            animate={heroState}
          >
            <motion.div
              data-rv
              className="photo-outline"
              variants={{
                hidden: { opacity: 0 },
                show: { opacity: 1, transition: { duration: 1, delay: 0.5 } },
              }}
            />
            <motion.div
              data-rv
              className="portrait-frame"
              variants={{
                hidden: { clipPath: "inset(100% 0% 0% 0%)" },
                show: {
                  clipPath: "inset(0% 0% 0% 0%)",
                  transition: { duration: 1.25, ease: maskEase },
                },
              }}
            >
              <motion.img
                data-rv
                ref={portraitRef}
                src={portrait.url}
                width={768}
                height={1536}
                fetchPriority="high"
                alt="Satyam Verma seated in a peach suit"
                variants={{
                  hidden: { scale: 1.16 },
                  show: { scale: 1, transition: { duration: 1.7, ease } },
                }}
              />
              <div className="portrait-caption">
                <span>BASED IN INDIA</span>
                <span>
                  <MapPin size={12} /> Ranchi, Jharkhand
                </span>
              </div>
            </motion.div>
            <motion.div data-rv className="photo-note" variants={rise}>
              <span className="note-icon">
                <Code2 size={20} />
              </span>
              <div>
                Built with curiosity.
                <br />
                <span>Driven by possibility.</span>
              </div>
            </motion.div>
            <motion.span
              data-rv
              className="photo-side-label"
              variants={{
                hidden: { opacity: 0 },
                show: { opacity: 1, transition: { duration: 1 } },
              }}
            >
              SOFTWARE × INTELLIGENCE
            </motion.span>
          </motion.div>
          <motion.div
            data-rv
            className="hero-bottom"
            initial={{ opacity: 0 }}
            animate={{ opacity: loaded ? 1 : 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            <a href="#about">
              <span className="scroll-cue" aria-hidden="true" /> SCROLL TO EXPLORE
            </a>
            <span>THINK. BUILD. ITERATE.</span>
          </motion.div>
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
          <Stagger className="about-grid">
            <Item>
              <p className="about-lead">
                Curious by nature.
                <br />
                An engineer in the making.
              </p>
              <p className="about-location">
                <MapPin size={15} /> BIT Mesra · Ranchi, India
              </p>
            </Item>
            <Item className="about-body">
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
            </Item>
          </Stagger>
          <Stagger className="stats">
            <Item>
              <strong>
                <Counter value={600} suffix="+" />
              </strong>
              <span>DSA PROBLEMS SOLVED</span>
            </Item>
            <Item>
              <strong>
                <Counter value={5} decimals={0} />
                <span className="stat-prefix"> </span>
              </strong>
              <span>MAJOR PROJECTS</span>
            </Item>
            <Item>
              <strong>
                <Counter value={8.61} decimals={2} />
              </strong>
              <span>CURRENT CGPA</span>
            </Item>
            <Item className="stats-note">
              <Sparkles size={23} />
              <p>
                Always learning.
                <br />
                Always building.
              </p>
            </Item>
          </Stagger>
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
                  <motion.div
                    className="skill-row"
                    key={label}
                    variants={chips}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.3 }}
                  >
                    <Item className="skill-title">
                      <Icon size={20} />
                      <h3>{label}</h3>
                    </Item>
                    <div className="skill-items">
                      {items.map((item) => (
                        <motion.span data-rv key={item} variants={chip}>
                          {item}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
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
              <ProjectShowcase key={project.id} project={project} index={i} parallax={parallax} />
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
            <Stagger className="timeline">
              <Item className="timeline-item">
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
              </Item>
              <Item className="timeline-item">
                <div className="timeline-date">2021 — 2023</div>
                <h3>Central Board of Secondary Education</h3>
                <p>Class 12: 90% · Class 10: 76%</p>
                <p className="text-muted-foreground">Ramgarh, Jharkhand</p>
              </Item>
            </Stagger>
          </div>
        </section>
        <section id="achievements" className="section-wrap achievements-section">
          <SectionHeading
            number="05"
            label="SMALL WINS. STRONG FOUNDATIONS."
            title="Progress, one challenge at a time."
          />
          <Stagger className="achievements-grid">
            <Item className="achievement">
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
                <SwapArrow size={17} />
              </a>
            </Item>
            <Item className="achievement">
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
            </Item>
          </Stagger>
        </section>
        <section id="contact" className="section-wrap contact-section">
          <Stagger>
            <Item className="eyebrow">
              <span>06</span> WHAT'S NEXT?
            </Item>
            <Item className="contact-heading">
              <h2>
                Let's build something
                <br />
                <span>meaningful.</span>
              </h2>
              <div className="contact-arrow">
                <ArrowUpRight size={80} strokeWidth={1} />
              </div>
            </Item>
            <Item className="contact-bottom">
              <p>
                Open to internships, software engineering opportunities, AI/ML roles and meaningful
                technical collaborations.
              </p>
              <div className="contact-email-row">
                <a className="contact-email" href={`mailto:${email}`}>
                  {email}
                  <ArrowUpRight size={22} />
                </a>
                <button
                  type="button"
                  className={`copy-email ${copied ? "copied" : ""}`}
                  onClick={copyEmail}
                  aria-label="Copy email address"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={copied ? "done" : "copy"}
                      className="copy-email-state"
                      initial={{ opacity: 0, y: reduced ? 0 : 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: reduced ? 0 : -6 }}
                      transition={{ duration: reduced ? 0 : 0.18 }}
                    >
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                      {copied ? "COPIED" : "COPY"}
                    </motion.span>
                  </AnimatePresence>
                </button>
                <span className="sr-only" aria-live="polite">
                  {copied ? "Email address copied" : ""}
                </span>
              </div>
            </Item>
            <Item className="contact-socials">
              {socialLinks.slice(0, 3).map((link) => (
                <a href={link.url} key={link.name} target="_blank" rel="noopener noreferrer">
                  {link.name}
                  <ArrowUpRight size={15} />
                </a>
              ))}
            </Item>
          </Stagger>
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
      <AnimatePresence>
        {showTop && (
          <motion.a
            href="#home"
            className="to-top"
            aria-label="Back to top"
            initial={{ opacity: 0, y: reduced ? 0 : 14, scale: reduced ? 1 : 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduced ? 0 : 14, scale: reduced ? 1 : 0.9 }}
            transition={{ duration: reduced ? 0 : 0.3, ease }}
          >
            <ArrowUp size={18} />
          </motion.a>
        )}
      </AnimatePresence>
    </div>
  );
}
