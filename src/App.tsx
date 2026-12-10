import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Bike,
  Check,
  Compass,
  Flower2,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Palette,
  Plus,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";
import Sculpture from "./components/Sculpture";
import {
  creativeSkills,
  credentials,
  eventExpertise,
  events,
  interests,
  natureResponsibilities,
  previousResponsibilities,
  professionalSkills,
  projects,
  type Project,
} from "./content";

const navItems = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const filters = ["All", "Branding", "Campaigns", "Fashion"] as const;
type Filter = (typeof filters)[number];

function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.55V9h3.57v11.45Z" />
    </svg>
  );
}

const interestIcons = {
  bike: Bike,
  compass: Compass,
  sparkles: Sparkles,
  palette: Palette,
  flower: Flower2,
};

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionLabel({ number, children, light = false }: { number: string; children: ReactNode; light?: boolean }) {
  return (
    <div className={`section-label ${light ? "section-label--light" : ""}`}>
      <span>{number}</span>
      <span className="section-label-line" />
      <span>{children}</span>
    </div>
  );
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return <motion.div className="scroll-progress" style={{ scaleX }} />;
}

function CustomCursor() {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 420, damping: 34, mass: 0.35 });
  const ringY = useSpring(y, { stiffness: 420, damping: 34, mass: 0.35 });
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<"default" | "link" | "view">("default");

  useEffect(() => {
    if (reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;

    const move = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
    };
    const over = (event: PointerEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest("[data-cursor='view']")) setMode("view");
      else if (target.closest("a, button, input, textarea, select")) setMode("link");
      else setMode("default");
    };
    const leave = () => setVisible(false);

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.removeEventListener("mouseleave", leave);
    };
  }, [reduceMotion, x, y]);

  if (reduceMotion) return null;

  return (
    <div className={`custom-cursor ${visible ? "is-visible" : ""} is-${mode}`} aria-hidden="true">
      <motion.span className="cursor-ring" style={{ x: ringX, y: ringY }}>
        <AnimatePresence>
          {mode === "view" && (
            <motion.span initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }}>
              View
            </motion.span>
          )}
        </AnimatePresence>
      </motion.span>
      <motion.span className="cursor-dot" style={{ x, y }} />
    </div>
  );
}

function KarachiClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Karachi",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date()),
      );
    };
    update();
    const interval = window.setInterval(update, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <span className="karachi-clock">
      <span className="status-dot" />
      Karachi, PK {time && `· ${time}`}
    </span>
  );
}

function Header({ onContact }: { onContact: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`site-header ${scrolled ? "site-header--scrolled" : ""} ${!scrolled && !menuOpen ? "site-header--hero" : ""} ${menuOpen ? "site-header--menu" : ""}`}
      >
        <a href="#home" className="brand" aria-label="Saba Shah home" onClick={() => setMenuOpen(false)}>
          <span className="brand-monogram">SS</span>
          <span className="brand-wordmark">
            Saba Shah
            <small>Brand & Marketing</small>
          </span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={activeSection === item.href.slice(1) ? "active" : ""}
              aria-current={activeSection === item.href.slice(1) ? "location" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="button button--small button--dark header-cta" onClick={onContact}>
            Let’s talk <ArrowUpRight size={16} />
          </button>
          <button
            className="menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mobile-menu-inner">
              <span className="eyebrow">Explore the portfolio</span>
              <nav aria-label="Mobile navigation">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    className={activeSection === item.href.slice(1) ? "active" : ""}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + index * 0.07 }}
                  >
                    <span>0{index + 1}</span>
                    {item.label}
                    <ArrowUpRight size={28} />
                  </motion.a>
                ))}
              </nav>
              <div className="mobile-menu-footer">
                <span><MapPin size={15} /> Karachi, Pakistan</span>
                <button
                  className="button button--lime"
                  onClick={() => {
                    setMenuOpen(false);
                    onContact();
                  }}
                >
                  Start a conversation <ArrowUpRight size={17} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Hero({ onContact }: { onContact: () => void }) {
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const enter = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section className="hero" id="home" ref={heroRef}>
      <span className="hero-background-word" aria-hidden="true">SABA</span>
      <div className="hero-grid">
        <motion.div className="hero-copy" style={reduceMotion ? undefined : { y: copyY }}>
          <motion.div className="availability" {...enter(0.08)}>
            <span className="status-dot" />
            Available for select collaborations
          </motion.div>
          <motion.h1 {...enter(0.16)}>
            Building brands.
            <br />
            <em>Creating impact.</em>
          </motion.h1>
          <motion.p className="hero-disciplines" {...enter(0.25)}>
            Brand Management <span /> Marketing <span /> Digital Strategy
            <span className="disciplines-second"> Event & Partnership Management</span>
          </motion.p>
          <motion.p className="hero-description" {...enter(0.33)}>
            I’m Saba — a marketing and brand management professional turning bold ideas into
            meaningful brand experiences, lasting partnerships and successful projects.
          </motion.p>
          <motion.div className="hero-actions" {...enter(0.41)}>
            <a href="#work" className="button button--dark">
              Explore my work <ArrowUpRight size={18} />
            </a>
            <button className="text-button" onClick={onContact}>
              Let’s connect <ArrowRight size={18} />
            </button>
          </motion.div>
          <motion.div className="hero-location" {...enter(0.49)}>
            <MapPin size={15} />
            Based in Karachi, Pakistan
            <span className="hero-location-line" />
            Working beyond borders
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          style={reduceMotion ? undefined : { y: visualY }}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="portrait-frame">
            <img src="/images/saba-portrait.jpg" alt="Saba Shah — brand and marketing professional" />
            <div className="portrait-shade" />
            <div className="portrait-caption">
              <span>Saba Shah</span>
              <span>Brand Manager · Karachi</span>
            </div>
          </div>
          <div className="hero-orbit" aria-hidden="true">
            <svg viewBox="0 0 120 120">
              <defs>
                <path id="orbitPath" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" />
              </defs>
              <text>
                <textPath href="#orbitPath">STRATEGY · CREATIVITY · EXECUTION · </textPath>
              </text>
            </svg>
            <ArrowUpRight size={30} strokeWidth={1.4} />
          </div>
          <div className="sculpture-wrap">
            <Sculpture />
          </div>
          <span className="visual-note">Ideas, made tangible.</span>
        </motion.div>
      </div>
      <div className="hero-bottom">
        <a href="#work" className="scroll-cue">
          <span><ArrowDown size={16} /></span>
          Scroll to explore
        </a>
        <div className="hero-meta">
          <KarachiClock />
          <span className="hero-index">Portfolio / 2026</span>
        </div>
      </div>
    </section>
  );
}

function BrandStrip() {
  const brands = ["Nature", "Asia Water", "Nature Custom", "Pardah Collection", "iCustomLabel"];
  return (
    <div className="brand-strip" aria-label="Selected brands and collaborations">
      <span className="brand-strip-label">Brands & collaborations</span>
      <div className="brand-marquee">
        <div className="brand-marquee-track">
          {[...brands, ...brands].map((brand, index) => (
            <span key={`${brand}-${index}`}>
              {brand} <i>✦</i>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectModal({
  project,
  onClose,
  onNext,
  onContact,
}: {
  project: Project;
  onClose: () => void;
  onNext: () => void;
  onContact: () => void;
}) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={{ opacity: 0, y: 50, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.98 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close project">
          <X size={22} />
        </button>
        <div className="project-modal-image">
          <img src={project.image} alt={project.alt} />
          <span>{project.category}</span>
        </div>
        <div className="project-modal-content">
          <div className="project-modal-heading">
            <div>
              <span className="eyebrow">Selected project</span>
              <h2 id="project-modal-title">{project.title}</h2>
              <p>{project.subtitle}</p>
            </div>
            <div className="project-role">
              <span>My role</span>
              <strong>{project.role}</strong>
            </div>
          </div>
          <p className="project-overview">{project.overview}</p>
          <div className="project-services">
            <span className="eyebrow">Scope of work</span>
            <div>
              {project.services.map((service) => (
                <span key={service}>{service}</span>
              ))}
            </div>
          </div>
          <div className="project-modal-actions">
            <button
              className="button button--dark"
              onClick={() => {
                onClose();
                onContact();
              }}
            >
              Discuss a similar project <ArrowUpRight size={17} />
            </button>
            <button className="text-button" onClick={onNext}>
              Next project <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Work({ onContact }: { onContact: () => void }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const visibleProjects = projects.filter((project) => filter === "All" || project.category === filter);
  const selectedProject = projects.find((project) => project.id === selectedId) ?? null;

  const showNext = () => {
    if (!selectedProject) return;
    const currentIndex = projects.findIndex((project) => project.id === selectedProject.id);
    setSelectedId(projects[(currentIndex + 1) % projects.length].id);
  };

  const handleTilt = (event: ReactMouseEvent<HTMLButtonElement>) => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    event.currentTarget.style.setProperty("--ry", `${(px - 0.5) * 7}deg`);
    event.currentTarget.style.setProperty("--rx", `${(0.5 - py) * 7}deg`);
    event.currentTarget.style.setProperty("--mx", `${px * 100}%`);
    event.currentTarget.style.setProperty("--my", `${py * 100}%`);
  };

  const resetTilt = (event: ReactMouseEvent<HTMLButtonElement>) => {
    event.currentTarget.style.setProperty("--ry", "0deg");
    event.currentTarget.style.setProperty("--rx", "0deg");
  };

  return (
    <section className="work-section section-shell" id="work">
      <Reveal>
        <SectionLabel number="01">Selected work</SectionLabel>
        <div className="section-heading-row">
          <h2>
            Where strategy
            <br />
            meets <em>story.</em>
          </h2>
          <p>
            A selection of brand worlds, campaigns and creative concepts built with purpose,
            clarity and a sharp eye for opportunity.
          </p>
        </div>
      </Reveal>
      <Reveal className="work-filter" delay={0.08}>
        <div className="filter-tabs" role="tablist" aria-label="Filter projects">
          {filters.map((item) => (
            <button
              key={item}
              role="tab"
              aria-selected={filter === item}
              className={filter === item ? "active" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
              <span>
                {item === "All" ? projects.length : projects.filter((project) => project.category === item).length}
              </span>
            </button>
          ))}
        </div>
        <span className="work-count">0{visibleProjects.length} projects</span>
      </Reveal>
      <motion.div className="projects-grid" layout>
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
            >
              <button
                className="project-card-button"
                data-cursor="view"
                onClick={() => setSelectedId(project.id)}
                onMouseMove={handleTilt}
                onMouseLeave={resetTilt}
              >
                <div className="project-image">
                  <img src={project.image} alt={project.alt} loading="lazy" />
                  <span className="project-number">0{projects.indexOf(project) + 1}</span>
                  <span className="project-open"><ArrowUpRight size={22} /></span>
                  <span className="project-category">{project.category}</span>
                </div>
                <div className="project-info">
                  <div className="project-title-row">
                    <div>
                      <h3>{project.title}</h3>
                      <p className="project-subtitle">{project.subtitle}</p>
                    </div>
                    <ArrowUpRight className="project-title-arrow" size={26} strokeWidth={1.4} />
                  </div>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tags">
                    {project.services.slice(0, 3).map((service) => (
                      <span key={service}>{service}</span>
                    ))}
                  </div>
                </div>
              </button>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedId(null)}
            onNext={showNext}
            onContact={onContact}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function About() {
  return (
    <section className="about-section" id="about">
      <div className="section-shell">
        <Reveal>
          <SectionLabel number="02" light>About me</SectionLabel>
        </Reveal>
        <div className="about-grid">
          <Reveal className="about-heading">
            <h2>
              Strategy with <em>soul.</em>
              <br />
              Ideas with <em>purpose.</em>
            </h2>
            <div className="about-signature">Saba Shah</div>
          </Reveal>
          <Reveal className="about-copy" delay={0.12}>
            <p className="about-lead">
              I’m a marketing and brand management professional with practical experience in
              building brands that people notice, understand and remember.
            </p>
            <p>
              My journey combines creative thinking, strategic planning, communication and
              execution. From brand development and digital campaigns to event partnerships and
              business operations, I enjoy connecting the dots between a good idea and a
              meaningful result.
            </p>
            <p>
              I’m always exploring new opportunities, building professional relationships and
              creating experiences that leave a lasting impression.
            </p>
            <a href="#experience" className="text-button text-button--light">
              Explore my journey <ArrowRight size={18} />
            </a>
          </Reveal>
        </div>
        <div className="about-stats">
          <Reveal className="stat" delay={0.05}>
            <span className="stat-number">04</span>
            <span className="stat-label">Brand worlds<br />developed</span>
          </Reveal>
          <Reveal className="stat" delay={0.12}>
            <span className="stat-number">13</span>
            <span className="stat-label">Events & brand<br />experiences</span>
          </Reveal>
          <Reveal className="stat" delay={0.19}>
            <span className="stat-number">360°</span>
            <span className="stat-label">Thinking across<br />brand & business</span>
          </Reveal>
          <Reveal className="about-quote" delay={0.24}>
            <Sparkles size={24} strokeWidth={1.3} />
            <p>“Good branding doesn’t just look right. It feels right — and works right.”</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const [open, setOpen] = useState<"nature" | "previous" | null>("nature");

  return (
    <section className="experience-section section-shell" id="experience">
      <Reveal>
        <SectionLabel number="03">Professional experience</SectionLabel>
        <div className="section-heading-row">
          <h2>
            Built through
            <br />
            <em>doing.</em>
          </h2>
          <p>
            Hands-on experience across brand, marketing, events and operations — with a focus on
            turning strategy into action.
          </p>
        </div>
      </Reveal>
      <div className="experience-list">
        <Reveal>
          <div className={`experience-item ${open === "nature" ? "is-open" : ""}`}>
            <button className="experience-toggle" onClick={() => setOpen(open === "nature" ? null : "nature")} aria-expanded={open === "nature"}>
              <span className="experience-index">01</span>
              <span className="experience-title">
                <strong>Brand Manager</strong>
                <span>Nature · Brand Management & Marketing</span>
              </span>
              <span className="experience-toggle-icon"><Plus size={22} /></span>
            </button>
            <AnimatePresence initial={false}>
              {open === "nature" && (
                <motion.div
                  className="experience-content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="experience-content-inner">
                    <p className="experience-intro">
                      Leading brand positioning, communication and campaign execution while bringing
                      creative, digital and partnership opportunities together.
                    </p>
                    <div className="responsibility-grid">
                      {natureResponsibilities.map((item, index) => (
                        <div key={item}>
                          <span>{String(index + 1).padStart(2, "0")}</span>
                          <p>{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className={`experience-item ${open === "previous" ? "is-open" : ""}`}>
            <button className="experience-toggle" onClick={() => setOpen(open === "previous" ? null : "previous")} aria-expanded={open === "previous"}>
              <span className="experience-index">02</span>
              <span className="experience-title">
                <strong>Previous Experience</strong>
                <span>Operations, Coordination & Marketing Support</span>
              </span>
              <span className="experience-toggle-icon"><Plus size={22} /></span>
            </button>
            <AnimatePresence initial={false}>
              {open === "previous" && (
                <motion.div
                  className="experience-content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="experience-content-inner">
                    <p className="experience-intro">
                      A practical foundation in organizational management, business communication and
                      promotional coordination.
                    </p>
                    <div className="responsibility-grid responsibility-grid--two">
                      {previousResponsibilities.map((item, index) => (
                        <div key={item}>
                          <span>0{index + 1}</span>
                          <p>{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Events({ onContact }: { onContact: () => void }) {
  return (
    <section className="events-section" id="events">
      <div className="section-shell">
        <Reveal>
          <SectionLabel number="04">Events & brand activations</SectionLabel>
        </Reveal>
        <div className="events-hero">
          <Reveal className="events-copy">
            <h2>
              Making moments
              <br />
              <em>memorable.</em>
            </h2>
            <p>
              From the first conversation to the final follow-up, I manage the event lifecycle with
              creativity, coordination and a calm hand on execution.
            </p>
            <div className="event-role">
              <span>My role</span>
              <p>Brand Manager · Event & Partnership Management · Marketing & Project Coordination</p>
            </div>
            <button className="button button--dark" onClick={onContact}>
              Plan an event with me <ArrowUpRight size={18} />
            </button>
          </Reveal>
          <Reveal className="events-feature" delay={0.1}>
            <img src="/images/event-feature.jpg" alt="Premium brand activation and exhibition event" loading="lazy" />
            <span className="events-feature-tag"><span className="status-dot" /> On-ground, on-point</span>
          </Reveal>
        </div>
        <Reveal className="event-list-heading">
          <h3>Selected events & experiences</h3>
          <span>13 activations & collaborations</span>
        </Reveal>
        <div className="event-list">
          {events.map((event, index) => (
            <Reveal key={event.number} delay={Math.min(index * 0.025, 0.2)}>
              <div className="event-row">
                <span className="event-number">{event.number}</span>
                <div>
                  <h4>{event.name}</h4>
                  <p>{event.type}</p>
                </div>
                <ArrowUpRight size={20} strokeWidth={1.4} />
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="event-expertise">
          <div>
            <span className="eyebrow">Event management & execution</span>
            <h3>Every detail.<br /><em>Considered.</em></h3>
          </div>
          <div className="event-expertise-list">
            {eventExpertise.map((item, index) => (
              <div key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Skills() {
  const renderSkills = (items: string[]) =>
    items.map((skill, index) => (
      <div className="skill-row" key={skill}>
        <span>{String(index + 1).padStart(2, "0")}</span>
        <p>{skill}</p>
        <ArrowUpRight size={17} strokeWidth={1.5} />
      </div>
    ));

  return (
    <section className="skills-section section-shell" id="skills">
      <Reveal>
        <SectionLabel number="05">Skills & expertise</SectionLabel>
        <div className="section-heading-row">
          <h2>
            A strategic mind.
            <br />
            A <em>creative eye.</em>
          </h2>
          <p>
            A versatile skill set that moves comfortably between the bigger picture and the smallest
            brand detail.
          </p>
        </div>
      </Reveal>
      <div className="skills-grid">
        <Reveal className="skills-card skills-card--dark">
          <div className="skills-card-heading">
            <span>01 / Professional</span>
            <Sparkles size={24} strokeWidth={1.3} />
          </div>
          <h3>The business<br />of brands.</h3>
          <div className="skills-list">{renderSkills(professionalSkills)}</div>
        </Reveal>
        <Reveal className="skills-card skills-card--light" delay={0.1}>
          <div className="skills-card-heading">
            <span>02 / Creative</span>
            <Palette size={24} strokeWidth={1.3} />
          </div>
          <h3>The art of<br />standing out.</h3>
          <div className="skills-list">{renderSkills(creativeSkills)}</div>
          <div className="creative-note">
            <span>✦</span>
            <p>Creative ideas, grounded in strategy and brought to life with intention.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="education-section" id="education">
      <div className="section-shell">
        <Reveal>
          <SectionLabel number="06">Education & certifications</SectionLabel>
          <div className="section-heading-row">
            <h2>
              Always learning.
              <br />
              Always <em>evolving.</em>
            </h2>
            <p>
              A foundation built through academic learning, professional training and a genuine
              curiosity for what’s next.
            </p>
          </div>
        </Reveal>
        <div className="credential-list">
          {credentials.map((credential, index) => (
            <Reveal key={credential.title} delay={index * 0.05}>
              <div className="credential-row">
                <span className="credential-number">0{index + 1}</span>
                <h3>{credential.title}</h3>
                <p>{credential.description}</p>
                <span className="credential-mark"><Check size={17} /></span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Beyond() {
  return (
    <section className="beyond-section section-shell" id="beyond">
      <Reveal>
        <SectionLabel number="07">Beyond work</SectionLabel>
        <div className="section-heading-row">
          <h2>
            Beyond the
            <br />
            <em>boardroom.</em>
          </h2>
          <p>
            A glimpse into the interests, creativity and experiences that keep me curious, inspired
            and grounded.
          </p>
        </div>
      </Reveal>
      <div className="interests-grid">
        {interests.map((interest, index) => {
          const Icon = interestIcons[interest.icon as keyof typeof interestIcons];
          return (
            <Reveal
              key={interest.title}
              className={`interest-card ${interest.image ? "interest-card--image" : "interest-card--text"} interest-card--${index + 1}`}
              delay={index * 0.06}
            >
              {interest.image ? (
                <>
                  <img src={interest.image} alt={interest.title} loading="lazy" />
                  <div className="interest-overlay">
                    <span><Icon size={19} strokeWidth={1.5} /></span>
                    <h3>{interest.title}</h3>
                    <ArrowUpRight size={22} strokeWidth={1.4} />
                  </div>
                </>
              ) : (
                <>
                  <span className="interest-icon"><Icon size={25} strokeWidth={1.3} /></span>
                  <div>
                    <span className="interest-number">0{index + 1}</span>
                    <h3>{interest.title}</h3>
                  </div>
                  <ArrowUpRight size={22} strokeWidth={1.4} />
                </>
              )}
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

function Contact({ onContact }: { onContact: () => void }) {
  const circleRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const magneticX = useMotionValue(0);
  const magneticY = useMotionValue(0);
  const springX = useSpring(magneticX, { stiffness: 220, damping: 18 });
  const springY = useSpring(magneticY, { stiffness: 220, damping: 18 });

  const moveCircle = (event: ReactMouseEvent<HTMLButtonElement>) => {
    if (reduceMotion || !circleRef.current) return;
    const rect = circleRef.current.getBoundingClientRect();
    magneticX.set((event.clientX - rect.left - rect.width / 2) * 0.22);
    magneticY.set((event.clientY - rect.top - rect.height / 2) * 0.22);
  };

  const resetCircle = () => {
    magneticX.set(0);
    magneticY.set(0);
  };

  return (
    <section className="contact-section" id="contact">
      <div className="section-shell">
        <Reveal>
          <SectionLabel number="08">Contact</SectionLabel>
        </Reveal>
        <div className="contact-grid">
          <Reveal className="contact-heading">
            <h2>
              Let’s create
              <br />
              something <em>meaningful.</em>
            </h2>
            <motion.button
              ref={circleRef}
              className="contact-circle"
              style={{ x: springX, y: springY }}
              onClick={onContact}
              onMouseMove={moveCircle}
              onMouseLeave={resetCircle}
              aria-label="Start a conversation"
            >
              <ArrowUpRight size={44} strokeWidth={1.2} />
            </motion.button>
          </Reveal>
          <Reveal className="contact-details" delay={0.1}>
            <p>
              For professional collaborations, brand partnerships, marketing projects and event
              opportunities — let’s start a conversation.
            </p>
            <button className="button button--dark" onClick={onContact}>
              Start a conversation <Send size={17} />
            </button>
            <div className="contact-lines">
              <div><MapPin size={18} /><span>Karachi, Pakistan</span></div>
              <div><LinkedInIcon size={18} /><span>LinkedIn</span><small>Coming soon</small></div>
              <div><Mail size={18} /><span>Email</span><small>Coming soon</small></div>
              <div><MessageCircle size={18} /><span>WhatsApp</span><small>Coming soon</small></div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-shell">
        <div className="footer-top">
          <a href="#home" className="footer-brand">Saba Shah<span>®</span></a>
          <p>Building brands. Creating experiences.<br />Making things happen.</p>
          <a href="#home" className="back-to-top">Back to top <ArrowUp size={18} /></a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Saba Shah. All rights reserved.</span>
          <span>Karachi, Pakistan</span>
          <span>Designed with intention.</span>
        </div>
      </div>
    </footer>
  );
}

function ContactModal({ onClose }: { onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);
  const [brief, setBrief] = useState({ name: "", email: "", projectType: "", message: "" });

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const newBrief = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      projectType: String(data.get("projectType") ?? ""),
      message: String(data.get("message") ?? ""),
    };
    setBrief(newBrief);
    try {
      const stored = JSON.parse(localStorage.getItem("saba-portfolio-enquiries") || "[]");
      localStorage.setItem(
        "saba-portfolio-enquiries",
        JSON.stringify([...stored, { ...newBrief, createdAt: new Date().toISOString() }]),
      );
    } catch {
      // The downloadable brief remains available if local storage is unavailable.
    }
    setSubmitted(true);
  };

  const downloadBrief = () => {
    const content = `PROJECT BRIEF — SABA SHAH\n\nName: ${brief.name}\nEmail: ${brief.email}\nProject type: ${brief.projectType}\n\nProject details:\n${brief.message}\n`;
    const url = URL.createObjectURL(new Blob([content], { type: "text/plain" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "saba-shah-project-brief.txt";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      className="modal-backdrop contact-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        className="contact-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.98 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <button className="modal-close" onClick={onClose} aria-label="Close contact form"><X size={22} /></button>
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <span className="eyebrow">Let’s work together</span>
              <h2 id="contact-modal-title">Tell me about<br /><em>your idea.</em></h2>
              <p className="contact-modal-intro">
                Share a few details to create a project brief. Direct contact details will be added soon.
              </p>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <label>
                    Your name
                    <input name="name" type="text" placeholder="Full name" required autoFocus />
                  </label>
                  <label>
                    Email address
                    <input name="email" type="email" placeholder="you@company.com" required />
                  </label>
                </div>
                <label>
                  What can I help with?
                  <select name="projectType" required defaultValue="">
                    <option value="" disabled>Select a project type</option>
                    <option>Brand strategy & management</option>
                    <option>Digital marketing & campaigns</option>
                    <option>Event & partnership management</option>
                    <option>Creative collaboration</option>
                    <option>Other opportunity</option>
                  </select>
                </label>
                <label>
                  A little about the project
                  <textarea name="message" rows={4} placeholder="Goals, timeline, and anything else you’d like to share…" required />
                </label>
                <button className="button button--dark" type="submit">
                  Create project brief <ArrowUpRight size={18} />
                </button>
                <p className="form-note">Your details stay in this browser until direct contact is enabled.</p>
              </form>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              className="form-success"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span className="success-icon"><Check size={32} /></span>
              <span className="eyebrow">Brief ready</span>
              <h2 id="contact-modal-title">Thank you,<br /><em>{brief.name.split(" ")[0]}.</em></h2>
              <p>
                Your project brief has been created and saved on this device. Download a copy to keep
                or share once direct contact details are live.
              </p>
              <div className="success-actions">
                <button className="button button--dark" onClick={downloadBrief}>Download brief <ArrowDown size={17} /></button>
                <button className="text-button" onClick={onClose}>Back to portfolio <ArrowRight size={17} /></button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 800);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#home"
          className="floating-top"
          aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
        >
          <ArrowUp size={20} />
        </motion.a>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const openContact = () => setContactOpen(true);
  const closeContact = () => setContactOpen(false);

  return (
    <>
      <ScrollProgress />
      <CustomCursor />
      <Header onContact={openContact} />
      <main>
        <Hero onContact={openContact} />
        <BrandStrip />
        <Work onContact={openContact} />
        <About />
        <Experience />
        <Events onContact={openContact} />
        <Skills />
        <Education />
        <Beyond />
        <Contact onContact={openContact} />
      </main>
      <Footer />
      <BackToTop />
      <AnimatePresence>
        {contactOpen && <ContactModal onClose={closeContact} />}
      </AnimatePresence>
    </>
  );
}
