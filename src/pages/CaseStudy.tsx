import { Navigate, useParams } from 'react-router-dom'
import { CaseStudyLayout } from '@/components/sections/CaseStudyLayout'
import { getProject } from '@/data/projects'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'

export default function CaseStudy() {
  const { slug = '' } = useParams()
  const project = getProject(slug)
  useDocumentMeta(project?.title ?? 'Not found', project?.blurb ?? 'Case study not found.', `/work/${slug}`)
  if (!project) return <Navigate to="/#work" replace />
  return <CaseStudyLayout project={project} />
}
