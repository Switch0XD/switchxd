import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Download, Menu } from 'lucide-react'
import { Github, Linkedin } from '@/components/ui/brand-icons'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { nav, site } from '@/data/site'

const iconLink = 'rounded-full p-2 text-muted transition-colors hover:bg-white/10 hover:text-fg'

export function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="no-print sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" className="font-display text-lg font-bold tracking-tight" aria-label="SwitchXD home">
          Switch<span className="text-lime">XD</span>
          <span className="ml-1 font-mono text-lime" aria-hidden>_</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-3 py-2 text-sm transition-colors hover:text-fg ${isActive && !item.to.includes('#') ? 'text-fg' : 'text-muted'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <a className={`${iconLink} hidden sm:block`} href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub profile">
            <Github size={18} aria-hidden />
          </a>
          <a className={`${iconLink} hidden sm:block`} href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
            <Linkedin size={18} aria-hidden />
          </a>
          <a className={`${iconLink} hidden sm:block`} href={site.resume} target="_blank" rel="noreferrer" aria-label="Download resume (PDF)">
            <Download size={18} aria-hidden />
          </a>
          <Button asChild size="sm" className="ml-2 hidden sm:inline-flex">
            <Link to="/contact">Let&apos;s Build Something</Link>
          </Button>

          <Dialog open={open} onOpenChange={setOpen}>
            <button type="button" onClick={() => setOpen(true)} className={`${iconLink} lg:hidden`} aria-label="Open menu">
              <Menu size={22} aria-hidden />
            </button>
            <DialogContent className="inset-y-0 right-0 w-[min(88vw,360px)] overflow-y-auto p-6">
              <DialogTitle className="font-display text-lg font-bold">Menu</DialogTitle>
              <DialogDescription className="sr-only">Site navigation</DialogDescription>
              <nav aria-label="Mobile" className="mt-6 flex flex-col">
                {[{ label: 'Home', to: '/' }, ...nav].map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="border-b border-line py-4 font-display text-2xl hover:text-lime"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild>
                  <Link to="/contact" onClick={() => setOpen(false)}>Let&apos;s Build Something</Link>
                </Button>
                <Button asChild variant="ghost">
                  <a href={site.resume} target="_blank" rel="noreferrer">Resume</a>
                </Button>
              </div>
              <div className="mt-6 flex gap-3 font-mono text-sm text-muted">
                <a href={site.github} target="_blank" rel="noreferrer" className="hover:text-lime">GitHub</a>
                <a href={site.linkedin} target="_blank" rel="noreferrer" className="hover:text-lime">LinkedIn</a>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  )
}
