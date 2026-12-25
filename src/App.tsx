import { useEffect, useState } from 'react'
import './App.css'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Research', href: '#research' },
  { label: 'Contact', href: '#contact' },
]

const experiences = [
  {
    company: 'Freelance · Remote',
    title: 'Forward Deployed Engineer (Voice AI)',
    period: 'Oct 2026 – Present',
    summary:
      'Embedded with customers to turn requirements into working AI systems: voice agents, RAG assistants, CRM integrations and outbound sales automation.',
    bullets: [
      'Build and ship voice AI agents on open-source platforms such as Dograh, in Python with PostgreSQL and RAG-based knowledge retrieval.',
      'Built the guardrails that keep voice agents safe at scale: per-agent call-length limits, daily and monthly call-minute limits, and an auto-pause when calls start failing.',
      'Made call results reliable: idempotent webhook inbox, a reconcile job for lost results, and provider errors surfaced on every failed call.',
      'Deliver CRM integrations, AI assistants and full-stack apps with AI features, hosted on AWS and Linux, working directly with clients from requirements to production.',
    ],
  },
  {
    company: 'IITI Drishti CPS Foundation',
    title: 'Junior Full-Stack Developer',
    period: 'Dec 2025 – Jul 2026',
    summary:
      'Worked on a digital twin platform for human health modeling, with healthcare data validation and exchange workflows.',
    bullets: [
      'Designed database schemas and API payload contracts for reliable transfer and storage of standardized healthcare data.',
      'Implemented an HL7 FHIR R4 interoperability layer and integrated the ABHA identity framework for patient-data linkage.',
      'Supported on-site deployment validation at AIIMS Delhi, coordinating with clinical and engineering teams.',
    ],
  },
  {
    company: 'Varpas Concepts Pvt. Ltd.',
    title: 'Full-Stack Developer',
    period: 'Dec 2024 – Sept 2025',
    summary:
      'Led full lifecycle delivery of a healthcare inventory platform spanning Next.js interfaces, secure APIs, and cloud infrastructure.',
    bullets: [
      'Architected scalable, multi-tenant backend services with OAuth 2.0 access control.',
      'Optimized Google Cloud Platform infrastructure, cutting operating costs by 25%.',
      'Improved API latency by ~10 ms through refactors and performance-focused profiling.',
      'Delivered an HL7 FHIR R4 compliant integration layer for seamless health data exchange.',
    ],
  },
  {
    company: 'Zerobug (Homofer Pvt. Ltd.)',
    title: 'Software Development Engineer',
    period: 'Dec 2023 – Dec 2024',
    summary:
      'Shipped employee productivity tooling, automating attendance, leave requests, and compliance reporting.',
    bullets: [
      'Built attendance and leave modules with end-to-end tracking across web and mobile touchpoints.',
      'Implemented Firebase Cloud Functions to automate secure report distribution.',
      'Integrated geofencing and automated alerts to guarantee accurate, on-time check-ins.',
      'Elevated team engineering practices with CI improvements and code review guardrails.',
    ],
  },
]

const projects = [
  {
    name: 'AI Outbound Voice Platform',
    status: 'Production · private repo',
    description:
      'Multi-tenant platform where AI voice agents call leads and email sequences follow up. I built the call, campaign and compliance side: agent settings, call limits, auto-pause rules, a reliable webhook inbox with reconciliation, and per-tenant Postgres isolation with audit logging.',
    tags: ['Python', 'PostgreSQL', 'Redis', 'Dograh', 'Row-level security'],
  },
  {
    name: 'AI Assistant Platform',
    status: 'Production · private repo',
    description:
      'Platform for business AI assistants with LangGraph.js agents, an onboarding wizard and an embeddable chat widget. I built the onboarding flow and the chat widget.',
    tags: ['TypeScript', 'Next.js', 'LangGraph.js', 'RAG'],
  },
  {
    name: 'FHIR Demo',
    status: 'Open source',
    description:
      'Small public HL7 FHIR R4 demo showing patient data exchange over a REST API, from my healthcare interoperability work.',
    tags: ['HL7 FHIR', 'Node.js', 'TypeScript', 'REST'],
    href: 'https://github.com/Switch0XD/fhir-demo',
  },
]

const research = [
  {
    title: 'A New Forensic Framework for NoSQL Databases',
    period: 'Nov 2023',
    detail:
      'Six-phase forensic pipeline for wide-column databases featuring automated clustering (K-means, DBSCAN, K-medoids) to surface anomalies.',
  },
  {
    title: 'A Forensic Framework for NoSQL Databases: Using Blockchain and Quantum Technology',
    period: 'Aug 2023',
    detail:
      'Explored blockchain-backed logging with quantum-resilience analysis to harden digital evidence chains.',
  },
]

const skills = [
  {
    category: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'Vite', 'Tailwind CSS'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express', 'REST APIs'],
  },
  {
    category: 'Data & Cloud',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'AWS', 'GCP', 'Firebase'],
  },
  {
    category: 'AI',
    items: ['LLM agents', 'LangGraph.js', 'RAG', 'Voice AI (Dograh)', 'Claude Code', 'Codex'],
  },
  {
    category: 'DevOps',
    items: ['Linux', 'GitHub Actions', 'Docker'],
  },
  {
    category: 'Protocols',
    items: ['HL7 FHIR', 'REST'],
  },
]

const achievements = [
  {
    title: 'Second Place — HackTheSpace Hackathon',
    period: 'Sep 2023',
    detail:
      'Built blockchain-backed academic credential storage with Ethers.js, Solidity, React, Pinata IPFS, and Hardhat.',
  },
  {
    title: 'Third Place — University Chess Tournament',
    period: 'Nov 2022',
    detail: 'Secured podium finish representing VIT in the annual chess championship.',
  },
]

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark'
    const stored = window.localStorage.getItem('switchxd-theme')
    if (stored === 'dark' || stored === 'light') {
      if (typeof document !== 'undefined') {
        document.documentElement.dataset.theme = stored
      }
      return stored
    }
    const resolved = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.theme = resolved
    }
    return resolved
  })

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('[data-animate]')

    if (!nodes.length) {
      return
    }

    const observer = new IntersectionObserver(
      (entries, observerInstance) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observerInstance.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.2 }
    )

    nodes.forEach((node) => observer.observe(node))

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (typeof document === 'undefined') return
    document.documentElement.dataset.theme = theme
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('switchxd-theme', theme)
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  const themeLabel = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
  const themeIcon = theme === 'dark' ? '🌞' : '🌙'

  return (
    <div className="page">
      <div className="ambient ambient--one" aria-hidden="true" />
      <div className="ambient ambient--two" aria-hidden="true" />

      <header className="hero" id="home">
        <nav className="nav" aria-label="Primary navigation">
          <a className="nav__brand" href="#home" aria-label="SwitchXD Home">
            <img src="/logo.svg" alt="" />
          </a>
          <div className="nav__links">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="nav__link">
                {link.label}
              </a>
            ))}
          </div>
          <div className="nav__actions">
            <button
              type="button"
              className="nav__theme"
              onClick={toggleTheme}
              aria-label={themeLabel}
              title={themeLabel}
            >
              <span aria-hidden="true">{themeIcon}</span>
            </button>
            <a
              className="nav__cta"
              href="/Kuldeep_Singh_Resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Download Résumé
            </a>
          </div>
        </nav>

        <div className="hero__layout">
          <div className="hero__copy" data-animate>
            <p className="hero__name">Kuldeep Singh</p>
            <span className="hero__label">
              Forward Deployed Engineer · Voice AI · RAG · Full-Stack
            </span>
            <h1 className="hero__title">
              I turn customer requirements into AI systems that run in production.
            </h1>
            <p className="hero__subtitle">
              I work embedded with customers to build and ship voice agents, RAG assistants, CRM integrations and
              outbound sales automation, with the guardrails that keep them reliable. Node.js, TypeScript, Python,
              PostgreSQL and AWS.
            </p>
            <div className="hero__actions">
              <a
                className="button button--primary"
                href="https://calendly.com/switchxd/30min"
                target="_blank"
                rel="noreferrer"
              >
                Book a call
              </a>
              <a className="button button--ghost" href="mailto:switch2ks@gmail.com">
                Hire me
              </a>
              <a className="button button--ghost" href="#projects">
                See my work
              </a>
            </div>
            <dl className="hero__stats">
              <div>
                <dt>Now</dt>
                <dd>Freelance forward deployed engineer</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>Voice AI · RAG · agents</dd>
              </div>
              <div>
                <dt>Availability</dt>
                <dd>Immediate · remote or Pune</dd>
              </div>
            </dl>
          </div>

          <aside className="hero__card" data-animate>
            <div className="hero__orbit">
              <span className="hero__orbit-shape hero__orbit-shape--grid" aria-hidden="true" />
              <span className="hero__orbit-shape hero__orbit-shape--dots" aria-hidden="true" />
              <img src="/image.svg" alt="" loading="lazy" />
            </div>
            <div className="hero__card-content">
              <p className="hero__card-title">
                Currently building voice AI and RAG systems as a freelance forward deployed engineer.
              </p>
              <p className="hero__card-text">
                Multi-tenant architectures with Postgres isolation, reliable call and webhook pipelines, and
                healthcare-grade data handling (HL7 FHIR).
              </p>
              <div className="hero__chips">
                <span>Voice AI</span>
                <span>RAG</span>
                <span>Node.js · Python</span>
                <span>PostgreSQL · AWS</span>
              </div>
            </div>
          </aside>
        </div>
      </header>

      <main>
        <section id="about" className="section" data-animate>
          <div className="section__heading">
            <span className="eyebrow">About</span>
            <h2>Customers need AI that works inside their workflow, not another demo.</h2>
          </div>
          <div className="section__content section__content--grid">
            <p>
              As a forward deployed engineer I sit with the customer, learn how their calls, CRM and sales process
              really work, then build and ship the AI system and keep it running. Before that I built full-stack
              healthcare products on HL7 FHIR at three companies.
            </p>
            <ul className="checklist">
              <li>Turn ambiguous customer requirements into working systems, end to end.</li>
              <li>Build with guardrails: call limits, auto-pause, idempotent webhooks, audit logs.</li>
              <li>Use Claude Code and Codex daily, and review every change myself.</li>
            </ul>
          </div>
        </section>

        <section id="experience" className="section" data-animate>
          <div className="section__heading">
            <span className="eyebrow">Experience</span>
            <h2>Impact in action</h2>
          </div>
          <div className="timeline">
            {experiences.map((role) => (
              <article key={role.company} className="timeline__item">
                <header>
                  <div>
                    <h3>{role.title}</h3>
                    <p className="timeline__company">{role.company}</p>
                  </div>
                  <span className="timeline__period">{role.period}</span>
                </header>
                <p className="timeline__summary">{role.summary}</p>
                <ul>
                  {role.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section section--projects" data-animate>
          <div className="section__heading">
            <span className="eyebrow">Projects</span>
            <h2>Things I have built</h2>
            <p className="section__lead">
              Two are private company repositories, so I describe them at a high level and can walk you through
              them live.
            </p>
          </div>
          <div className="cards">
            {projects.map((project) => (
              <article key={project.name} className="card">
                <div className="card__status">{project.status}</div>
                <h3>
                  {project.href ? (
                    <a href={project.href} target="_blank" rel="noreferrer">
                      {project.name} ↗
                    </a>
                  ) : (
                    project.name
                  )}
                </h3>
                <p>{project.description}</p>
                <div className="card__tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="research" className="section section--alt" data-animate>
          <div className="section__heading">
            <span className="eyebrow">Research</span>
            <h2>Where security meets science</h2>
            <p className="section__lead">
              Bridging forensic science, blockchain, and quantum resilience to future-proof digital evidence chains.
            </p>
          </div>
          <div className="research">
            {research.map((item) => (
              <article key={item.title} className="research__item">
                <header>
                  <h3>{item.title}</h3>
                  <span>{item.period}</span>
                </header>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" data-animate>
          <div className="section__heading">
            <span className="eyebrow">Toolkit</span>
            <h2>Tools I ship with</h2>
          </div>
          <div className="skills">
            {skills.map((group) => (
              <div key={group.category} className="skills__group">
                <h3>{group.category}</h3>
                <div>
                  {group.items.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section section--alt" data-animate>
          <div className="section__heading">
            <span className="eyebrow">Highlights</span>
            <h2>Beyond the backlog</h2>
          </div>
          <div className="achievements">
            {achievements.map((item) => (
              <article key={item.title} className="achievements__item">
                <header>
                  <h3>{item.title}</h3>
                  <span>{item.period}</span>
                </header>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer id="contact" className="footer" data-animate>
        <div>
          <span className="eyebrow">Contact</span>
          <h2>Tell me the workflow you want automated.</h2>
          <p>
            I am available now for forward deployed engineer, voice AI and full-stack roles or projects, remote or
            Pune.
          </p>
        </div>
        <div className="footer__cta">
          <a
            className="button button--primary"
            href="https://calendly.com/switchxd/30min"
            target="_blank"
            rel="noreferrer"
          >
            Book a 30-min call
          </a>
          <a className="button button--ghost" href="mailto:switch2ks@gmail.com">
            Email switch2ks@gmail.com
          </a>
          <div className="footer__links">
            <a href="https://linkedin.com/in/switchxd/" target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a href="https://github.com/Switch0XD" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href="/Kuldeep_Singh_Resume.pdf" target="_blank" rel="noreferrer">
              Résumé ↗
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
