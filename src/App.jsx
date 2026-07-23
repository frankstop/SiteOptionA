/*
THESIS: A living operator transcript proves that Frank solves real business problems; it refuses the generic developer hero plus card-grid portfolio.
OWN-WORLD: P1 phosphor green on curved near-black glass, one mono voice, printed states, hard rules, scanlines, and afterimage hierarchy.
STORY: Understand the local-business website offer, inspect real work, verify experience, then start a project by email.
FIRST VIEWPORT: A narrow system rail frames a wide transcript with the offer, two actions, and a verified grocery-operations evidence trace above the fold.
FORM: Green-phosphor terminal in a midnight machine room; selected wildcard direction; seed 7e9cf160.
*/

import { useEffect, useState } from 'react'
import {
  experience,
  featuredProjects,
  games,
  projectArchive,
  services,
} from './content'
import './App.css'

const assetUrl = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`

const sections = [
  ['home', 'HOME'],
  ['work', 'WORK'],
  ['services', 'SERVICES'],
  ['experience', 'EXPERIENCE'],
  ['about', 'ABOUT'],
  ['contact', 'CONTACT'],
]

function ExternalLink({ href, children, className = '' }) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children} <span aria-hidden="true">↗</span>
    </a>
  )
}

function SectionHeader({ id, command, title, summary }) {
  return (
    <header className="section-header">
      <p className="command-line" aria-hidden="true">
        <span className="prompt">&gt;</span> {command}
      </p>
      <div className="section-title-row">
        <h2 id={`${id}-title`}>{title}</h2>
        <span className="status-chip">STATUS: READY</span>
      </div>
      {summary && <p className="section-summary">{summary}</p>}
    </header>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [activeProject, setActiveProject] = useState(featuredProjects[0].id)
  const selectedProject =
    featuredProjects.find((project) => project.id === activeProject) ?? featuredProjects[0]

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-20% 0px -65%', threshold: [0.08, 0.25, 0.5] },
    )

    sections.forEach(([id]) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <div className="tube" aria-label="Frank Valdez portfolio and services">
        <div className="tube-glass">
          <aside className={`system-rail ${menuOpen ? 'is-open' : ''}`}>
            <div className="identity-block">
              <a className="wordmark" href="#home" onClick={closeMenu}>
                FRANK_VALDEZ<span className="cursor cursor-small" aria-hidden="true" />
              </a>
              <p>NEW YORK, NY</p>
              <p className="online-line">
                <span className="online-dot" aria-hidden="true" /> ONLINE / AVAILABLE
              </p>
            </div>

            <button
              className="menu-toggle"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              [{menuOpen ? ' CLOSE ' : ' MENU '}]
            </button>

            <nav id="primary-navigation" aria-label="Primary navigation">
              <ul>
                {sections.map(([id, label]) => (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      aria-current={activeSection === id ? 'location' : undefined}
                      onClick={closeMenu}
                    >
                      <span aria-hidden="true">[</span> {label}{' '}
                      <span aria-hidden="true">]</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="rail-status" aria-label="Availability status">
              <span>SYSTEM STATUS</span>
              <strong>AVAILABLE FOR LOCAL WEB PROJECTS</strong>
              <span>[ OK ]</span>
            </div>
          </aside>

          <main id="main-content" className="transcript">
            <section id="home" className="hero-section" aria-labelledby="home-title">
              <div className="session-bar">
                <span>OPERATOR TRANSCRIPT</span>
                <span>SESSION: FRANK_VALDEZ.COM</span>
              </div>

              <div className="boot-log" aria-label="Introduction">
                <p>&gt; SESSION STARTED: FRANK_VALDEZ</p>
                <p>&gt; LOCATION: NEW YORK, NY</p>
                <p>&gt; ROLE: TECHNICAL OPERATOR / WEB DESIGNER / SOFTWARE BUILDER</p>
              </div>

              <h1 id="home-title">
                Websites built around the way your business actually works.
                <span className="cursor" aria-hidden="true" />
              </h1>

              <p className="hero-lede">
                I design practical websites for local businesses—and build software when the
                workflow needs more than a page.
              </p>

              <div className="hero-actions" aria-label="Primary actions">
                <a
                  className="terminal-button terminal-button-primary"
                  href="mailto:frankiejvaldez@gmail.com?subject=Local%20business%20website%20project"
                >
                  [ START A PROJECT ]
                </a>
                <a className="terminal-button" href="#work">
                  [ VIEW SELECTED WORK ]
                </a>
              </div>

              <dl className="evidence-trace">
                <div>
                  <dt>BUSINESS CONDITION</dt>
                  <dd>TWO GROCERY LOCATIONS / LEGACY POS / WEEKLY PUBLISHING</dd>
                </div>
                <div>
                  <dt>OPERATIONS WORK</dt>
                  <dd>SQL VALIDATION / DASHBOARDS / WORDPRESS WORKFLOWS</dd>
                </div>
                <div>
                  <dt>VERIFIED SCALE</dt>
                  <dd>14,000 ACTIVE SKUS RECONCILED BEFORE BATCH WORK</dd>
                </div>
              </dl>

              <p className="hero-proof">
                CURRENT ROLE: <strong>IT OPERATIONS MANAGER</strong>
                <span aria-hidden="true"> // </span>
                THE WORK STARTS WITH WHAT IS ACTUALLY HAPPENING.
              </p>
            </section>

            <section id="work" className="transcript-section" aria-labelledby="work-title">
              <SectionHeader
                id="work"
                command="LIST /SELECTED_WORK --WITH-EVIDENCE"
                title="Selected work"
                summary="Tools that came out of real workflows, presented as inspectable evidence rather than decoration."
              />

              <div className="project-console">
                <div className="project-index" aria-label="Select a featured project">
                  {featuredProjects.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      className={activeProject === project.id ? 'is-active' : ''}
                      aria-pressed={activeProject === project.id}
                      onClick={() => setActiveProject(project.id)}
                    >
                      <span>{project.title}</span>
                      <small>{project.status}</small>
                    </button>
                  ))}
                </div>

                <article className="project-readout" aria-live="polite">
                  <div className="readout-bar">
                    <span>CASE FILE: {selectedProject.id.toUpperCase()}</span>
                    <span>{selectedProject.status}</span>
                  </div>
                  <p className="project-category">{selectedProject.category}</p>
                  <h3>{selectedProject.title}</h3>
                  <p className="project-summary">{selectedProject.summary}</p>
                  <dl>
                    <div>
                      <dt>CONDITION</dt>
                      <dd>{selectedProject.condition}</dd>
                    </div>
                    <div>
                      <dt>INTERVENTION</dt>
                      <dd>{selectedProject.intervention}</dd>
                    </div>
                    <div>
                      <dt>EVIDENCE</dt>
                      <dd>{selectedProject.evidence}</dd>
                    </div>
                  </dl>
                  <div className="readout-actions">
                    {selectedProject.live && (
                      <ExternalLink href={selectedProject.live}>[ OPEN LIVE WORK ]</ExternalLink>
                    )}
                    <ExternalLink href={selectedProject.repo}>[ VIEW SOURCE ]</ExternalLink>
                  </div>
                </article>
              </div>

              <details className="archive-log">
                <summary>[ OPEN FULL PROJECT LOG ]</summary>
                <div className="archive-table">
                  {projectArchive.map(([name, type, live, repo]) => (
                    <div className="archive-row" key={name}>
                      <span>{name}</span>
                      <small>{type}</small>
                      <span className="archive-links">
                        <ExternalLink href={live}>LIVE</ExternalLink>
                        <ExternalLink href={repo}>SOURCE</ExternalLink>
                      </span>
                    </div>
                  ))}
                </div>
              </details>
            </section>

            <section id="services" className="transcript-section" aria-labelledby="services-title">
              <SectionHeader
                id="services"
                command="RUN /SERVICES --LOCAL-BUSINESS"
                title="Website design for businesses that have work to do"
                summary="No mystery package and no invented growth promises—just a clear build tied to what your customers and staff need."
              />

              <div className="service-list">
                {services.map((service) => (
                  <article key={service.code} className="service-entry">
                    <div className="service-code">{service.code}</div>
                    <div>
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                    </div>
                    <ul>
                      {service.includes.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              <div className="process-log">
                <p className="process-heading">PROCESS LOG</p>
                <ol>
                  <li>
                    <strong>UNDERSTAND</strong>
                    <span>What the business does, who needs the site, and what keeps getting in the way.</span>
                  </li>
                  <li>
                    <strong>MAP</strong>
                    <span>The content, actions, constraints, and proof the site must carry.</span>
                  </li>
                  <li>
                    <strong>BUILD</strong>
                    <span>A responsive working version that can be evaluated early.</span>
                  </li>
                  <li>
                    <strong>VERIFY</strong>
                    <span>The real copy, links, devices, edge cases, and handoff—not just the happy path.</span>
                  </li>
                </ol>
              </div>

              <div className="inline-cta">
                <p>&gt; HAVE A SITE THAT ISN&apos;T PULLING ITS WEIGHT?</p>
                <a
                  className="terminal-button terminal-button-primary"
                  href="mailto:frankiejvaldez@gmail.com?subject=Website%20project%20inquiry"
                >
                  [ TELL ME WHAT ISN&apos;T WORKING ]
                </a>
              </div>
            </section>

            <section id="experience" className="transcript-section" aria-labelledby="experience-title">
              <SectionHeader
                id="experience"
                command="READ /RESUME --PROOF-FIRST"
                title="Experience in systems already in motion"
                summary="Operational technical work across stores, enterprise IT, support, data, training, and safety-critical teams."
              />

              <div className="experience-log">
                {experience.map((item, index) => (
                  <details key={`${item.role}-${item.years}`} open={index === 0}>
                    <summary>
                      <span className="experience-years">{item.years}</span>
                      <span>
                        <strong>{item.role}</strong>
                        <small>{item.org}</small>
                      </span>
                      <span className="expand-label" aria-hidden="true">
                        [ DETAILS ]
                      </span>
                    </summary>
                    <p>{item.proof}</p>
                  </details>
                ))}
              </div>

              <div className="credential-strip">
                <div>
                  <span>EDUCATION</span>
                  <strong>B.S. Computer &amp; Information Science</strong>
                  <p>SUNY Old Westbury · 2025 · Magna Cum Laude · 3.85 GPA</p>
                </div>
                <div>
                  <span>CERTIFICATIONS</span>
                  <strong>Google UX Design / Google IT Support</strong>
                  <p>Google via Coursera · credentials issued 2025 and 2020</p>
                </div>
              </div>

              <ExternalLink
                className="terminal-button"
                href="https://frankstop.github.io/Resume/"
              >
                [ OPEN FULL RESUME ]
              </ExternalLink>
            </section>

            <section id="about" className="transcript-section about-section" aria-labelledby="about-title">
              <SectionHeader
                id="about"
                command="WHOAMI --HUMAN"
                title="Careful, direct, and close to the work"
              />

              <div className="about-layout">
                <figure className="portrait-terminal">
                  <img
                    src={assetUrl('/assets/frank-valdez.jpeg')}
                    alt="Frank Valdez"
                    width="640"
                    height="640"
                    loading="lazy"
                  />
                  <figcaption>SUBJECT: FRANK VALDEZ / NEW YORK</figcaption>
                </figure>
                <div className="about-copy">
                  <p>
                    I&apos;m a technical operator and builder with experience across enterprise IT
                    support, browser-based software, data experimentation, and AI-assisted
                    workflows.
                  </p>
                  <p>
                    The pattern in my work is consistent: find the real blocker, understand the
                    environment around it, build the smallest useful system, and leave the process
                    clearer than I found it.
                  </p>
                  <p>
                    I use modern tools—including Codex and Claude—to move faster, but I verify
                    against source files, live endpoints, generated output, browser behavior, and
                    explicit acceptance criteria. Outside of work, I stay close to surfing,
                    skateboarding, games, and design.
                  </p>
                  <div className="skill-lines" aria-label="Core capabilities">
                    <span>WEB: REACT / VITE / JAVASCRIPT / HTML / CSS</span>
                    <span>OPERATIONS: SQL SERVER / POS / MICROSOFT 365 / USER SUPPORT</span>
                    <span>TOOLS: PYTHON / TYPESCRIPT / GITHUB ACTIONS / REST APIS</span>
                    <span>LANGUAGES: ENGLISH / SPANISH</span>
                  </div>
                </div>
              </div>

              <details className="playground-log">
                <summary>[ OPEN PLAYGROUND: 14 BROWSER GAMES ]</summary>
                <p>
                  A secondary lab for game loops, input handling, rendering, and small interaction
                  experiments—playable with nothing to install.
                </p>
                <div className="game-grid">
                  {games.map(([name, image, url]) => (
                    <ExternalLink href={url} className="game-entry" key={name}>
                      <img
                        src={assetUrl(`/assets/games/${image}`)}
                        alt=""
                        width="480"
                        height="300"
                        loading="lazy"
                      />
                      <span>{name}</span>
                    </ExternalLink>
                  ))}
                </div>
              </details>
            </section>

            <section id="contact" className="transcript-section contact-section" aria-labelledby="contact-title">
              <SectionHeader
                id="contact"
                command="CONNECT --START-A-PROJECT"
                title="Tell me what needs to work better"
                summary="A short email is enough. Share the business, the current site if one exists, and the problem you want the new version to solve."
              />

              <a
                className="contact-address"
                href="mailto:frankiejvaldez@gmail.com?subject=Website%20project%20inquiry"
              >
                frankiejvaldez@gmail.com<span className="cursor" aria-hidden="true" />
              </a>

              <div className="contact-links">
                <ExternalLink href="https://github.com/frankstop">[ GITHUB ]</ExternalLink>
                <ExternalLink href="https://www.linkedin.com/in/frankiejvaldez">
                  [ LINKEDIN ]
                </ExternalLink>
                <a href="#home">[ RETURN TO TOP ]</a>
              </div>

              <footer>
                <span>© {new Date().getFullYear()} FRANK VALDEZ</span>
                <span>END OF TRANSMISSION</span>
              </footer>
            </section>
          </main>
        </div>
      </div>
    </div>
  )
}

export default App
