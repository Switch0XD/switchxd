import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import Home from '@/pages/Home'

const CaseStudy = lazy(() => import('@/pages/CaseStudy'))
const Lab = lazy(() => import('@/pages/Lab'))
const Writing = lazy(() => import('@/pages/Writing'))
const About = lazy(() => import('@/pages/About'))
const Resume = lazy(() => import('@/pages/Resume'))
const Contact = lazy(() => import('@/pages/Contact'))

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<div className="min-h-screen" />}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="work/:slug" element={<CaseStudy />} />
            <Route path="lab" element={<Lab />} />
            <Route path="writing" element={<Writing />} />
            <Route path="about" element={<About />} />
            <Route path="resume" element={<Resume />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
