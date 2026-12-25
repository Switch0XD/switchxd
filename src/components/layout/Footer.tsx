import { Link } from 'react-router-dom'
import { site } from '@/data/site'

export function Footer() {
  return (
    <footer className="no-print border-t border-line">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-bold">Switch<span className="text-lime">XD</span></p>
          <p className="mt-3 max-w-sm text-sm text-muted">
            Kuldeep Singh. Forward Deployed Engineer building voice AI and full-stack systems. {site.location}.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2 text-sm text-muted">
          <Link className="hover:text-lime" to="/#work">Work</Link>
          <Link className="hover:text-lime" to="/lab">Engineering Lab</Link>
          <Link className="hover:text-lime" to="/writing">Writing</Link>
          <Link className="hover:text-lime" to="/resume">Resume</Link>
          <Link className="hover:text-lime" to="/contact">Contact</Link>
        </nav>
        <div className="flex flex-col gap-2 text-sm text-muted">
          <a className="hover:text-lime" href={`mailto:${site.email}`}>{site.email}</a>
          <a className="hover:text-lime" href={site.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="hover:text-lime" href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="hover:text-lime" href={site.resume} target="_blank" rel="noreferrer">Download resume</a>
        </div>
      </div>
      <p className="border-t border-line px-5 py-5 text-center font-mono text-xs text-muted">
        © {new Date().getFullYear()} Kuldeep Singh · SwitchXD
      </p>
    </footer>
  )
}
