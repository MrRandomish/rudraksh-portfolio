import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Download,
  Github,
  Mail,
  X,
} from 'lucide-react';
import HeroScene from './components/HeroScene.jsx';
import { LINKS } from './data/profile.js';

const WORKS = [
  {
    id: 'buddyos',
    category: 'Software',
    year: '2026',
    title: 'BuddyOS',
    subtitle: 'Local-first AI desktop assistant with offline voice & memory',
    badge: 'Flagship · v0.3.0',
    description:
      'A desktop assistant with three personalities (JARVIS, FRIDAY, ULTRON), wake phrases and double-clap activation, project-isolated SQLite/FTS5 memory, and Windows UI Automation. Engineered to run on everyday laptops (i3-1215U / 8 GB RAM).',
    note: 'Public v0.3.0 still documents inherited runtime dependencies; removing them for a standalone architecture is ongoing work.',
    specs: [
      ['Shell', 'Tauri 2 · Rust'],
      ['Sidecar', 'Node.js 24.22.2'],
      ['Memory', 'SQLite + FTS5'],
      ['Voice', 'Parakeet TDT 0.6B v3 · ONNX'],
      ['Audio', 'Rust · CPAL'],
      ['Local AI', 'Ollama · LM Studio'],
    ],
    links: [
      { label: 'Website', href: LINKS.buddyosSite, primary: true },
      { label: 'GitHub', href: LINKS.buddyosRepo },
      { label: 'Releases', href: LINKS.buddyosReleases },
    ],
  },
  {
    id: 'rboost',
    category: 'Software',
    year: '2025',
    title: 'RBoost PRO',
    subtitle: 'Lightweight Windows PC optimisation utility · 104 downloads',
    badge: 'Uptodown · v1.1',
    description:
      'One-click optimisation, RAM and Windows service tuning, Chrome/Edge cleanup, restore points, and a PowerShell App Residue Remover. Dark-mode CustomTkinter GUI with zero ads or telemetry.',
    specs: [
      ['Stack', 'Python · CustomTkinter · PowerShell'],
      ['Platform', 'Windows'],
      ['Downloads', '104 listed on Uptodown'],
    ],
    links: [
      { label: 'Download on Uptodown', href: LINKS.rboostUptodown, primary: true, download: true },
      { label: 'Website', href: LINKS.rboostSite },
      { label: 'Source', href: LINKS.rboostRepo },
    ],
  },
  {
    id: 'ipchat',
    category: 'Software',
    year: '2025',
    title: 'IP Chat',
    subtitle: 'Direct IP-based Windows messaging — no accounts, no central server',
    badge: 'Uptodown · 2.2 MB',
    description:
      'Co-owned lightweight CLI messaging application for direct one-to-one communication over IP addresses. Distributed as a 2.2 MB Windows installer on Uptodown and itch.io.',
    specs: [
      ['Size', '2.2 MB installer'],
      ['Mode', 'Direct IP · CLI'],
      ['Platform', 'Windows'],
    ],
    links: [
      { label: 'Download on Uptodown', href: LINKS.ipchatUptodown, primary: true, download: true },
      { label: 'Web Page', href: LINKS.ipchatWeb },
      { label: 'Repo', href: LINKS.ipchatRepo },
    ],
  },
  {
    id: 'kali',
    category: 'Books',
    year: '2026',
    title: 'The Legend of Kali — Part 1',
    subtitle: '62,844-word sci-fi mythology novel manuscript',
    badge: 'Manuscript Complete',
    description:
      'Full-length novel blending Indian mythology with science fiction, written between May and July 2026. Submitted for publishing and literary representation to Siyahi, The Book Bakers, and BukAnt.',
    specs: [
      ['Genre', 'Sci-Fi Mythology'],
      ['Length', '62,844 words'],
      ['Submitted to', 'Siyahi · The Book Bakers · BukAnt'],
    ],
    links: [],
  },
  {
    id: 'ghast',
    category: 'Books',
    year: '2026',
    title: 'A Ghostly Ghast',
    subtitle: 'Self-published sci-fi book on BriBooks · 33 pages',
    badge: 'Published · BriBooks',
    description:
      'Published independently on BriBooks in May 2026 under Sci-Fi & The Future. Opens on the 2nd of April with a forest picnic alongside best friend Aarav.',
    specs: [
      ['Platform', 'BriBooks'],
      ['Length', '33 pages'],
      ['Released', 'May 2026'],
    ],
    links: [
      { label: 'Read on BriBooks', href: LINKS.bribooks, primary: true, book: true },
    ],
  },
  {
    id: 'pill-dispenser',
    category: 'Hardware',
    year: '2025',
    title: 'IoT Smart Pill Dispenser',
    subtitle: 'NTP-synced ESP32 medication dispenser with IR pickup check',
    badge: 'Prototype',
    description:
      'ESP32 firmware synced via free NTP time servers and Arduino IoT Cloud to trigger two servos, sound an alert buzzer, and verify pill retrieval with an IR confirmation sensor.',
    specs: [
      ['Board', 'ESP32'],
      ['Stack', 'Arduino C/C++ · NTP · Arduino IoT Cloud'],
      ['Actuators', '2× Servos · Buzzer · IR Sensor'],
    ],
    links: [],
  },
  {
    id: 'cropcraft',
    category: 'Hardware',
    year: '2026',
    title: 'CropCraft Digital Banker',
    subtitle: 'Arduino LCD ATM & balance tracker for an agricultural board game',
    badge: 'Prototype',
    description:
      'Designed for the Kaushal Vikas school project — an Arduino-based digital banker using pushbuttons and an LCD display to add, deduct, and store player balances.',
    specs: [
      ['Board', 'Arduino'],
      ['Parts', 'Pushbuttons · LCD Module'],
    ],
    links: [],
  },
  {
    id: 'avishkaar',
    category: 'Hardware',
    year: '2025',
    title: 'Avishkaar Robotics Builds',
    subtitle: 'Chaukidaar Patrol Bot & ArcherBot',
    badge: 'Microdegree',
    description:
      'Autonomous patrol and mechanism-based robotics builds assembled and programmed for the Avishkaar Robotics Advanced Milestone Microdegree.',
    specs: [
      ['Course', 'Avishkaar Advanced Milestone'],
      ['Builds', 'Chaukidaar Patrol Bot · ArcherBot'],
    ],
    links: [
      { label: 'YouTube Demos', href: LINKS.youtubeRobotics, primary: true },
      { label: 'Certificate', href: LINKS.certificate },
    ],
  },
];

const FILTERS = ['All', 'Software', 'Books', 'Hardware'];

const PRS = [
  { id: '#11', title: 'Fix selftest() offline fallback', href: LINKS.zehenPr11 },
  { id: '#12', title: 'Stub LOCAL_FILE in test_ai_answers.py', href: LINKS.zehenPr12 },
  { id: '#13', title: 'Guard missing uiautomation in ui_tabs()', href: LINKS.zehenPr13 },
];

export default function App() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [copied, setCopied] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const filtered = filter === 'All' ? WORKS : WORKS.filter((w) => w.category === filter);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selected]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="shell">
      <HeroScene />
      <div className="scrim" aria-hidden="true" />
      <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />

      {/* Minimal Header */}
      <header className="header">
        <div className="container header-inner">
          <a href="#top" className="logo">
            Rudraksh Purohit
          </a>
          <nav className="nav" aria-label="Primary">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Clean Full-Viewport Hero */}
        <section className="hero container">
          <motion.div
            className="hero-text"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="eyebrow mono">Developer · Robotics · Author</p>
            <h1>
              Building local-first software &amp; <em>systems that ship.</em>
            </h1>
            <p className="lead">
              Class IX student in Jodhpur, India. Creator of BuddyOS, published Windows apps on Uptodown,
              ESP32 hardware prototypes, and sci-fi mythology fiction.
            </p>
            <div className="cta-group">
              <a href="#work" className="btn btn-primary">
                Selected Work <ArrowRight size={15} />
              </a>
              <a href="#contact" className="btn btn-quiet">
                Get in touch
              </a>
            </div>
          </motion.div>
        </section>

        {/* Uncluttered Interactive Work Index */}
        <section className="section container" id="work">
          <div className="section-top">
            <div>
              <p className="eyebrow mono">Selected Work</p>
              <h2>Projects, Books &amp; Prototypes</h2>
            </div>

            <div className="filters" role="tablist" aria-label="Filter work">
              {FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat}
                  className={`filter-btn ${filter === cat ? 'active' : ''}`}
                  onClick={() => setFilter(cat)}
                >
                  {filter === cat && (
                    <motion.span
                      layoutId="filterPill"
                      className="filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="filter-label">{cat}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="work-list">
            <AnimatePresence mode="popLayout">
              {filtered.map((item) => (
                <motion.button
                  layout
                  key={item.id}
                  type="button"
                  className="work-row"
                  onClick={() => setSelected(item)}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <span className="mono row-cat">{item.category}</span>
                  <div className="row-main">
                    <strong>{item.title}</strong>
                    <span>{item.subtitle}</span>
                  </div>
                  <span className="mono row-year">{item.year}</span>
                  <ArrowRight size={16} className="row-arrow" />
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
          <p className="hint mono">Click any row to inspect specs, Uptodown downloads, and BriBooks links.</p>
        </section>

        {/* Quiet About & Open Source */}
        <section className="section container" id="about">
          <div className="about-grid">
            <div>
              <p className="eyebrow mono">About</p>
              <h2>Practical engineering, across software, hardware, and fiction.</h2>
              <p className="about-copy">
                I study in Class IX (Section C) at Happy Hours School, Jodhpur. I completed a 90-hour Advanced Robotics
                &amp; Embedded Systems course at AS Techies Academy and the Avishkaar Robotics Microdegree.
              </p>
              <p className="about-copy">
                My core stack covers Python, JavaScript, Node.js, Rust, Tauri 2, SQLite/FTS5, Arduino, and ESP32.
                Academic highlights include SilverZone IOS Level 2 (district &amp; state topper) and 98–100% school results.
              </p>
            </div>

            <div className="oss-panel">
              <p className="eyebrow mono">Open-Source PRs · priyanshusta/ZEHEN</p>
              <div className="pr-list">
                {PRS.map((pr) => (
                  <a key={pr.id} href={pr.href} target="_blank" rel="noopener noreferrer" className="pr-link">
                    <span className="mono pr-id">{pr.id}</span>
                    <span>{pr.title}</span>
                    <ArrowUpRight size={14} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Minimal Contact */}
        <section className="section container contact" id="contact">
          <p className="eyebrow mono">Contact</p>
          <h2 className="serif">Have a project in mind?</h2>
          <div className="cta-group">
            <a href={`mailto:${LINKS.email}`} className="btn btn-primary">
              <Mail size={15} />
              {LINKS.email}
            </a>
            <button type="button" onClick={copyEmail} className="btn btn-quiet">
              {copied ? <Check size={15} /> : <Copy size={15} />}
              {copied ? 'Copied' : 'Copy email'}
            </button>
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="btn btn-quiet">
              <Github size={15} />
              GitHub
            </a>
          </div>
        </section>
      </main>

      <footer className="footer container mono">
        <span>© {new Date().getFullYear()} Rudraksh Purohit</span>
        <span>MrRandomish · Jodhpur, India</span>
      </footer>

      {/* Interactive Detail Drawer */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.aside
              className="drawer"
              role="dialog"
              aria-modal="true"
              aria-label={selected.title}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="drawer-head">
                <span className="mono drawer-badge">{selected.badge}</span>
                <button type="button" className="drawer-close" onClick={() => setSelected(null)} aria-label="Close details">
                  <X size={18} />
                </button>
              </div>

              <h3>{selected.title}</h3>
              <p className="drawer-sub">{selected.subtitle}</p>
              <p className="drawer-desc">{selected.description}</p>

              {selected.note && <p className="drawer-note">{selected.note}</p>}

              <dl className="drawer-specs mono">
                {selected.specs.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>

              {selected.links.length > 0 && (
                <div className="drawer-actions">
                  {selected.links.map((lnk) => (
                    <a
                      key={lnk.href}
                      href={lnk.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn ${lnk.primary ? 'btn-primary' : 'btn-quiet'}`}
                    >
                      {lnk.download && <Download size={15} />}
                      {lnk.book && <BookOpen size={15} />}
                      {lnk.label}
                      <ArrowUpRight size={14} />
                    </a>
                  ))}
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
