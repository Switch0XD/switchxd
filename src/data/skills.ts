export const capabilities = [
  {
    id: 'fde',
    title: 'Forward Deployed Engineering',
    icon: 'Compass',
    items: [
      'Technical discovery and requirement analysis',
      'Product implementation',
      'Business workflow automation',
      'Enterprise integration',
      'End-to-end engineering ownership',
      'Production deployment',
    ],
  },
  {
    id: 'ai',
    title: 'Voice AI and AI Systems',
    icon: 'Mic',
    items: [
      'AI voice agent integration (Dograh)',
      'Conversational interfaces',
      'RAG architecture and knowledge retrieval',
      'LLM agents with LangGraph.js',
      'AI-enabled business automation',
      'Evaluation workflows (exploring)',
    ],
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Engineering',
    icon: 'Layers',
    items: [
      'React and Next.js',
      'TypeScript and JavaScript',
      'Node.js and REST APIs',
      'MongoDB and PostgreSQL',
      'Authentication and authorization',
      'Multi-tenant platforms',
    ],
  },
  {
    id: 'infra',
    title: 'Enterprise Infrastructure and Integrations',
    icon: 'ServerCog',
    items: [
      'Google Cloud Platform and AWS',
      'Firebase',
      'Docker and Linux',
      'GitHub Actions CI/CD',
      'OAuth2 and RBAC',
      'HL7 FHIR R4 and ABHA integration',
    ],
  },
]

export const stack = [
  { group: 'Frontend', color: 'lime', items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'] },
  { group: 'Backend', color: 'lime', items: ['Node.js', 'Express', 'REST APIs', 'Python'] },
  { group: 'Data and storage', color: 'cyan', items: ['PostgreSQL', 'MongoDB', 'Redis', 'Firebase'] },
  { group: 'Cloud and DevOps', color: 'lime', items: ['Google Cloud Platform', 'App Engine', 'AWS', 'Docker', 'Linux', 'GitHub Actions'] },
  { group: 'Security and architecture', color: 'cyan', items: ['OAuth2', 'RBAC', 'Multi-tenant design', 'Secure API design', 'HL7 FHIR R4'] },
  { group: 'AI and automation', color: 'cyan', items: ['Voice AI (Dograh)', 'RAG', 'LLM integration', 'AI agents', 'LangGraph.js', 'Claude Code', 'Codex'] },
]

export const exploring = ['Evals for voice agents']
