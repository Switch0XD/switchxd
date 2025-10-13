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
    name: 'Clinical Command Center',
    status: 'Upcoming',
    description:
      'Realtime dashboard for biomedical stockrooms, surfacing burn-rate predictions, smart reorder triggers, and audit trails.',
    tags: ['Next.js', 'tRPC', 'GCP', 'Realtime'],
  },
  {
    name: 'Ops Intelligence Mesh',
    status: 'In Discovery',
    description:
      'Composable API layer to unify attendance, payroll, and compliance data with role-aware access policies.',
    tags: ['TypeScript', 'Node.js', 'GraphQL', 'OAuth 2.0'],
  },
  {
    name: 'Zero-Downtime Deploy Kit',
    status: 'Concept',
    description:
      'Opinionated CI/CD starter for healthcare SaaS teams featuring canary deploys, audit logging, and security baselines.',
    tags: ['GitHub Actions', 'Docker', 'IaC'],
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
    items: ['JavaScript', 'TypeScript', 'Java'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Next.js', 'Vite', 'Tailwind CSS'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express'],
  },
  {
    category: 'Data & Cloud',
    items: ['MongoDB', 'SQL', 'Firebase', 'GCP', 'App Engine'],
  },
  {
    category: 'DevOps',
    items: ['GitHub Actions', 'Docker'],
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
              Full-Stack Developer · Cloud Native · FHIR Compliance
            </span>
            <h1 className="hero__title">
              Designing medical-grade digital experiences that delight teams and satisfy regulators.
            </h1>
            <p className="hero__subtitle">
              I specialize in building resilient, data-intense products for healthcare and operations teams —
              from HL7 compliant APIs to cloud-native dashboards and automation loops.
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
                See upcoming builds
              </a>
            </div>
            <dl className="hero__stats">
              <div>
                <dt>Stack coverage</dt>
                <dd>Frontend · Backend · DevOps</dd>
              </div>
              <div>
                <dt>Cloud savings</dt>
                <dd>25% GCP cost reduction</dd>
              </div>
              <div>
                <dt>Latency wins</dt>
                <dd>~10 ms faster APIs</dd>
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
                Currently designing inventory intelligence at Varpas Concepts.
              </p>
              <p className="hero__card-text">
                Focused on secure multi-tenant architectures, automation-first workflows, and delightful user
                journeys for healthcare teams.
              </p>
              <div className="hero__chips">
                <span>Next.js</span>
                <span>HL7 FHIR</span>
                <span>GCP</span>
                <span>CI/CD Automation</span>
              </div>
            </div>
          </aside>
        </div>
      </header>

      <main>
        <section id="about" className="section" data-animate>
          <div className="section__heading">
            <span className="eyebrow">About</span>
            <h2>Engineering calm, compliant systems for teams that move fast.</h2>
          </div>
          <div className="section__content section__content--grid">
            <p>
              From healthcare platforms to workforce automation, I thrive at the intersection of product vision and
              technical depth. I build experiences that surface critical signals, stay reliable under pressure, and
              remain effortless for end-users.
            </p>
            <ul className="checklist">
              <li>Translate ambiguous requirements into production-ready architectures.</li>
              <li>Design with a service mindset — observability, resilience, and guardrails included.</li>
              <li>Prototype fast, iterate with data, and keep stakeholders in the loop.</li>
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
            <h2>High-trust builds on the horizon</h2>
            <p className="section__lead">
              These concepts are in motion — reach out if you want early access or have a mission-critical idea to
              co-create.
            </p>
          </div>
          <div className="cards">
            {projects.map((project) => (
              <article key={project.name} className="card">
                <div className="card__status">{project.status}</div>
                <h3>{project.name}</h3>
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
            <h2>Interdisciplinary skills that ship confidence</h2>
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
          <h2>Let&apos;s build what your users can&apos;t live without.</h2>
          <p>
            Schedule a discovery sprint, invite me to collaborate, or just say hey. I respond fast and deliver with
            intention.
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
            <a href="https://github.com/switch0xd" target="_blank" rel="noreferrer">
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
