import { useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Cpu,
  Download,
  GitPullRequest,
  Github,
  Mail,
  Sparkles,
  Youtube,
} from 'lucide-react';
import HeroScene from './components/HeroScene.jsx';
import {
  BOOKS,
  BUDDYOS_SPECS,
  HARDWARE,
  LINKS,
  PRS,
  SOFTWARE_ITEMS,
  STACK,
} from './data/profile.js';

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function App() {
  const [activeApp, setActiveApp] = useState(SOFTWARE_ITEMS[0].id);
  const [copied, setCopied] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const currentApp = SOFTWARE_ITEMS.find((item) => item.id === activeApp) || SOFTWARE_ITEMS[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="app">
      <HeroScene />
      <div className="ambient-scrim" aria-hidden="true" />
      <motion.div className="progress-rail" style={{ scaleX }} aria-hidden="true" />

      {/* Top Navigation */}
      <header className="topbar">
        <div className="container topbar-inner">
          <a href="#top" className="brand">
            <span className="brand-mark" aria-hidden="true" />
            <span>MrRandomish</span>
          </a>

          <nav className="nav" aria-label="Primary">
            <a href="#buddyos">BuddyOS</a>
            <a href="#apps">Apps</a>
            <a href="#books">Books</a>
            <a href="#hardware">Hardware</a>
            <a href="#open-source">Open Source</a>
            <a href="#contact">Contact</a>
          </nav>

          <a className="nav-gh" href={LINKS.github} target="_blank" rel="noopener noreferrer">
            <Github size={15} />
            <span>GitHub</span>
          </a>
        </div>
      </header>

      <main id="top">
        {/* Full-bleed 3D Hero */}
        <section className="hero container">
          <motion.div
            className="hero-inner"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="kicker mono">
              <Sparkles size={13} />
              Jodhpur, India · Class IX · Builder &amp; Author
            </p>
            <h1 className="hero-title">
              Rudraksh Purohit
            </h1>
            <p className="hero-sub">
              I engineer <span>local-first AI desktop software</span>, publish lightweight Windows apps on{' '}
              <span>Uptodown</span>, build <span>Arduino &amp; ESP32 prototypes</span>, and write{' '}
              <span>sci-fi mythology fiction</span>.
            </p>

            <div className="hero-actions">
              <a className="btn btn-light" href="#buddyos">
                Explore BuddyOS
              </a>
              <a
                className="btn btn-outline"
                href={LINKS.rboostUptodown}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download size={15} />
                RBoost PRO
              </a>
              <a
                className="btn btn-outline"
                href={LINKS.ipchatUptodown}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download size={15} />
                IP Chat
              </a>
              <a
                className="btn btn-outline"
                href={LINKS.bribooks}
                target="_blank"
                rel="noopener noreferrer"
              >
                <BookOpen size={15} />
                BriBooks
              </a>
            </div>
          </motion.div>

          <motion.div
            className="hero-footer mono"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.8 }}
          >
            <span>BuddyOS v0.3.0 · 3 releases</span>
            <span>RBoost PRO · 104 downloads on Uptodown</span>
            <span>The Legend of Kali · 62,844 words</span>
            <span>Scroll to explore ↓</span>
          </motion.div>
        </section>

        {/* Chapter 1 — BuddyOS Flagship */}
        <section className="section container" id="buddyos">
          <motion.div className="chapter-head" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
            <span className="chapter-num mono">01 / FLAGSHIP</span>
            <h2>BuddyOS</h2>
            <p>
              A local-first AI desktop assistant engineered to run smoothly on everyday laptops —
              with three personalities, offline voice activation, and project-isolated memory.
            </p>
          </motion.div>

          <motion.div className="product-stage" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
            <div className="product-copy">
              <div className="meta-row mono">
                <span className="tag-accent">v0.3.0 · AGPL-3.0</span>
                <span>56 commits</span>
                <span>Win / Linux / macOS builds</span>
              </div>
              <h3>Built for privacy, speed, and real desktop control.</h3>
              <ul className="clean-list">
                <li><strong>Three personalities:</strong> JARVIS, FRIDAY, and ULTRON with custom wake phrases and double-clap activation.</li>
                <li><strong>Offline voice &amp; memory:</strong> NVIDIA Parakeet TDT 0.6B v3 (ONNX) + SQLite/FTS5 project-scoped memory with context pruning.</li>
                <li><strong>Flexible intelligence:</strong> Ollama &amp; LM Studio locally, or cloud APIs — with a desktop overlay, system tray, and CLI <code>Doctor</code>.</li>
                <li><strong>Everyday hardware target:</strong> Built around an Intel i3-1215U / 8&nbsp;GB RAM laptop.</li>
              </ul>
              <p className="honest">
                Note: Public <code>v0.3.0</code> documents inherited runtime dependencies; removing them for a cleaner standalone architecture is ongoing work.
              </p>
              <div className="action-row">
                <a className="btn btn-light" href={LINKS.buddyosSite} target="_blank" rel="noopener noreferrer">
                  Visit Website <ArrowUpRight size={15} />
                </a>
                <a className="btn btn-outline" href={LINKS.buddyosRepo} target="_blank" rel="noopener noreferrer">
                  GitHub Repo <ArrowUpRight size={15} />
                </a>
                <a className="btn btn-ghost" href={LINKS.buddyosReleases} target="_blank" rel="noopener noreferrer">
                  Releases <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <dl className="spec-list mono">
              {BUDDYOS_SPECS.map(([label, value]) => (
                <div key={label} className="spec-item">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </section>

        {/* Chapter 2 — Interactive Software Showcase */}
        <section className="section container" id="apps">
          <motion.div className="chapter-head" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
            <span className="chapter-num mono">02 / PUBLISHED SOFTWARE</span>
            <h2>Windows Apps &amp; Assistants</h2>
            <p>Select a project to inspect details and jump straight to its Uptodown download or repository.</p>
          </motion.div>

          <div className="switcher" role="tablist" aria-label="Software projects">
            {SOFTWARE_ITEMS.map((item) => (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={activeApp === item.id}
                className={`switch-tab ${activeApp === item.id ? 'active' : ''}`}
                onClick={() => setActiveApp(item.id)}
              >
                {activeApp === item.id && (
                  <motion.span className="switch-indicator" layoutId="switchIndicator" transition={{ type: 'spring', stiffness: 360, damping: 32 }} />
                )}
                <span className="switch-label">{item.title}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentApp.id}
              className="app-panel"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="app-panel-main">
                <div className="meta-row mono">
                  <span className="tag-accent">{currentApp.badge}</span>
                  <span>{currentApp.meta}</span>
                </div>
                <h3>{currentApp.title}</h3>
                <p className="app-tagline">{currentApp.tagline}</p>
                <p className="app-summary">{currentApp.summary}</p>
                <div className="action-row">
                  {currentApp.primary && (
                    <a className="btn btn-light" href={currentApp.primary.href} target="_blank" rel="noopener noreferrer">
                      <Download size={15} />
                      {currentApp.primary.label}
                    </a>
                  )}
                  {currentApp.secondary.map((lnk) => (
                    <a key={lnk.href} className="btn btn-outline" href={lnk.href} target="_blank" rel="noopener noreferrer">
                      {lnk.label} <ArrowUpRight size={14} />
                    </a>
                  ))}
                </div>
              </div>

              <div className="app-highlights">
                <span className="mono tiny-label">KEY HIGHLIGHTS</span>
                {currentApp.highlights.map((h) => (
                  <div key={h} className="highlight-row">
                    <span className="dot" aria-hidden="true" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </section>

        {/* Chapter 3 — Author & 3D Books */}
        <section className="section container" id="books">
          <motion.div className="chapter-head" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
            <span className="chapter-num mono">03 / AUTHOR &amp; FICTION</span>
            <h2>Books &amp; Manuscripts</h2>
            <p>Alongside software and electronics, I write sci-fi mythology fiction. Hover each book to rotate it in 3D.</p>
          </motion.div>

          <div className="books-layout">
            {BOOKS.map((book) => (
              <motion.article
                key={book.id}
                className="book-spread"
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.25 }}
              >
                <div className="book-viewport">
                  <div className={`book-3d book-${book.style}`} role="img" aria-label={`3D cover for ${book.titleLines.join(' ')}`}>
                    <div className="b-face b-front">
                      <span className="b-kicker mono">{book.kicker}</span>
                      <div>
                        <div className="b-title">
                          {book.titleLines[0]}
                          <br />
                          {book.titleLines[1]}
                        </div>
                        <div className="b-part mono">{book.part}</div>
                      </div>
                      <div className="b-author">Rudraksh Purohit</div>
                    </div>
                    <div className="b-face b-spine">
                      <span>{book.spine}</span>
                    </div>
                    <div className="b-face b-pages" />
                    <div className="b-face b-back" />
                  </div>
                </div>

                <div className="book-copy">
                  <div className="meta-row mono">
                    <span className="tag-accent">{book.status}</span>
                    <span>{book.metric}</span>
                    <span>{book.date}</span>
                  </div>
                  <h3 className="serif">{book.titleLines.join(' ')}{book.id === 'kali' ? ' — Part 1' : ''}</h3>
                  <p>{book.summary}</p>
                  <dl className="book-facts mono">
                    {book.facts.map(([k, v]) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                  {book.cta && (
                    <a className="btn btn-light" href={book.cta.href} target="_blank" rel="noopener noreferrer">
                      <BookOpen size={15} />
                      {book.cta.label} <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* Chapter 4 — Hardware Log */}
        <section className="section container" id="hardware">
          <motion.div className="chapter-head" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
            <span className="chapter-num mono">04 / HARDWARE &amp; ROBOTICS</span>
            <h2>Prototypes &amp; Lab Log</h2>
            <p>Completed physical builds clearly separated from ongoing research explorations.</p>
          </motion.div>

          <div className="ledger">
            {HARDWARE.map((item) => (
              <motion.div
                key={item.title}
                className="ledger-row"
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
              >
                <span className="mono ledger-date">{item.date}</span>
                <div className="ledger-title">
                  <Cpu size={15} className="accent-ico" />
                  <strong>{item.title}</strong>
                  <span className="mono status-mini">{item.status}</span>
                </div>
                <p>
                  {item.desc}
                  {item.links && (
                    <span className="inline-links">
                      {item.links.map((l) => (
                        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
                          {l.label} <ArrowUpRight size={12} />
                        </a>
                      ))}
                    </span>
                  )}
                </p>
                <span className="mono ledger-tech">{item.tech}</span>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Chapter 5 — Open Source PRs */}
        <section className="section container" id="open-source">
          <motion.div className="chapter-head" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
            <span className="chapter-num mono">05 / OPEN SOURCE</span>
            <h2>Pull Requests</h2>
            <p>Verified external pull requests authored by me — excluding forks and automated dependency updates.</p>
          </motion.div>

          <div className="ledger">
            {PRS.map((pr) => (
              <a key={pr.id} className="ledger-row ledger-link" href={pr.href} target="_blank" rel="noopener noreferrer">
                <span className="mono pr-num">{pr.id}</span>
                <div className="ledger-title">
                  <GitPullRequest size={15} className="accent-ico" />
                  <strong>{pr.repo}</strong>
                </div>
                <p>
                  <strong>{pr.title}</strong> — {pr.detail}
                </p>
                <span className="mono pr-open">Open ↗</span>
              </a>
            ))}
          </div>
        </section>

        {/* Chapter 6 — Stack & Background */}
        <section className="section container" id="about">
          <motion.div className="chapter-head" variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }}>
            <span className="chapter-num mono">06 / STACK &amp; BACKGROUND</span>
            <h2>Tools &amp; Academics</h2>
          </motion.div>

          <div className="two-col">
            <div className="stack-table">
              {STACK.map((row) => (
                <div key={row.group} className="stack-row">
                  <span className="mono stack-key">{row.group}</span>
                  <div className="stack-vals">
                    {row.items.map((it) => (
                      <span key={it}>{it}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="bio-col">
              <ul className="clean-list">
                <li><strong>Happy Hours School, Jodhpur</strong> — Class IX, Section C (2026–27).</li>
                <li><strong>AS Techies Academy</strong> — 90-hour Advanced Robotics &amp; Embedded Systems course + digital media internship tasks.</li>
                <li><strong>Avishkaar</strong> — Robotics Advanced Milestone Microdegree.</li>
                <li><strong>SilverZone IOS</strong> — Level 2 qualifier, district topper medal, state topper certification.</li>
                <li><strong>Matrix Olympiad</strong> — Participant (Matrix Academy, Sikar).</li>
              </ul>
              <div className="grades mono">
                <span>VIII Final <strong>98%</strong></span>
                <span>IX PT1 <strong>100%</strong></span>
                <span>Half-Yearly <strong>98%</strong></span>
                <span>PT2 <strong>99%</strong></span>
              </div>
              <p className="creative-note">
                Also developing a <strong>Narrative Game World</strong> (Game Bible &amp; canon leading to Parshuram&apos;s arrival) and directing short cinematic studio animatics.
              </p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="section contact container" id="contact">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.35 }}>
            <span className="chapter-num mono">07 / CONTACT</span>
            <h2 className="contact-heading serif">
              Let&apos;s build something <em>worth shipping.</em>
            </h2>
            <p className="contact-sub">
              Reach out about local-first AI, Windows desktop tooling, Arduino/ESP32 prototypes, or sci-fi writing.
            </p>
            <div className="hero-actions">
              <a className="btn btn-light" href={`mailto:${LINKS.email}`}>
                <Mail size={15} />
                {LINKS.email}
              </a>
              <button className="btn btn-outline" type="button" onClick={handleCopy}>
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? 'Copied' : 'Copy email'}
              </button>
              <a className="btn btn-outline" href={LINKS.github} target="_blank" rel="noopener noreferrer">
                <Github size={15} />
                GitHub
              </a>
              <a className="btn btn-outline" href={LINKS.rboostUptodown} target="_blank" rel="noopener noreferrer">
                <Download size={15} />
                RBoost PRO · Uptodown
              </a>
              <a className="btn btn-outline" href={LINKS.ipchatUptodown} target="_blank" rel="noopener noreferrer">
                <Download size={15} />
                IP Chat · Uptodown
              </a>
              <a className="btn btn-outline" href={LINKS.bribooks} target="_blank" rel="noopener noreferrer">
                <BookOpen size={15} />
                BriBooks
              </a>
              <a className="btn btn-outline" href={LINKS.youtubeRobotics} target="_blank" rel="noopener noreferrer">
                <Youtube size={15} />
                Robotics Demos
              </a>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="footer container mono">
        <span>© {new Date().getFullYear()} Rudraksh Purohit · MrRandomish</span>
        <span>React · Vite · Three.js · Framer Motion</span>
      </footer>
    </div>
  );
}
