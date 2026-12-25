export type Experiment = {
  title: string
  status: 'prototype' | 'experimental' | 'deployed'
  problem: string
  approach: string
  tech: string[]
  href?: string
  hrefLabel?: string
}

export const lab: Experiment[] = [
  {
    title: 'FHIR demo',
    status: 'prototype',
    problem: 'Show HL7 FHIR R4 patient data exchange over a small REST API.',
    approach: 'A public demo repository from my healthcare interoperability work.',
    tech: ['HL7 FHIR R4', 'REST APIs'],
    href: 'https://github.com/Switch0XD/fhir-demo',
    hrefLabel: 'View on GitHub',
  },
  {
    title: 'Stella, the portfolio voice guide',
    status: 'deployed',
    problem: 'Let a visitor ask about my work out loud instead of reading every page.',
    approach:
      'A voice agent on the Dograh platform, driven from a React panel. The page sends it only the current page and project as context.',
    tech: ['Voice AI', 'Dograh', 'React', 'TypeScript'],
  },
  {
    title: 'Voice call guardrails',
    status: 'experimental',
    problem: 'Stop voice agents from running too long, failing quietly or losing results.',
    approach:
      'A design pattern from my production work: per-agent call limits, minute budgets, auto-pause on failure rate, and an idempotent webhook inbox with reconciliation. This is a design note, not a public repository.',
    tech: ['PostgreSQL', 'Redis', 'Webhooks'],
  },
]
