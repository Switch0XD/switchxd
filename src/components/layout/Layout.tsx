import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Header } from './Header'
import { Footer } from './Footer'
import { StellaVoiceAssistant, type StellaContext } from '@/components/voice/StellaVoiceAssistant'
import { getProject } from '@/data/projects'

const categories: Record<string, string> = {
  '/': 'home',
  '/lab': 'engineering-lab',
  '/writing': 'writing',
  '/about': 'about',
  '/resume': 'resume',
  '/contact': 'contact',
}

// Set to true to show the Talk to Stella voice button again.
const SHOW_STELLA = false

function stellaContext(pathname: string): StellaContext {
  const slug = pathname.startsWith('/work/') ? pathname.split('/')[2] : undefined
  const project = slug ? getProject(slug) : undefined
  return {
    pageCategory: project ? 'case-study' : (categories[pathname] ?? null),
    projectName: project?.title ?? null,
    projectCategory: project?.domain ?? null,
  }
}

export function Layout() {
  const { pathname, hash } = useLocation()
  const reduce = useReducedMotion()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) return void el.scrollIntoView()
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-lime focus:px-4 focus:py-2 focus:text-bg">
        Skip to content
      </a>
      <Header />
      <motion.main
        id="main"
        key={pathname}
        initial={reduce ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        <Outlet />
      </motion.main>
      <Footer />
      {SHOW_STELLA && <StellaVoiceAssistant context={stellaContext(pathname)} />}
    </>
  )
}
