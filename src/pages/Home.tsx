import { Hero } from '@/components/sections/Hero'
import { ProblemToProduction } from '@/components/sections/ProblemToProduction'
import { SelectedWork } from '@/components/sections/SelectedWork'
import { CapabilitiesGrid } from '@/components/sections/CapabilitiesGrid'
import { TechStack } from '@/components/sections/TechStack'
import { ExperienceTimeline } from '@/components/sections/ExperienceTimeline'
import { CtaBand } from '@/components/sections/CtaBand'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'

export default function Home() {
  useDocumentMeta('SwitchXD', 'Kuldeep Singh (SwitchXD): Forward Deployed Engineer building voice AI and full-stack systems for healthcare, HR tech and sales automation.', '/')
  return (
    <>
      <Hero />
      <ProblemToProduction />
      <SelectedWork />
      <CapabilitiesGrid />
      <TechStack />
      <ExperienceTimeline />
      <CtaBand />
    </>
  )
}
