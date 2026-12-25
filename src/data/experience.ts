export type Role = {
  org: string
  title: string
  period: string
  summary: string
  bullets: string[]
  tech: string[]
}

export const experience: Role[] = [
  {
    org: 'Freelance',
    title: 'Forward Deployed Engineer (Voice AI)',
    period: 'Oct 2026 – Present',
    summary:
      'Embedded with customers to turn requirements into working AI systems: voice agents, RAG assistants, CRM integrations and outbound sales automation.',
    bullets: [
      'Build and ship voice AI agents on open-source platforms such as Dograh, in Python with PostgreSQL and RAG-based knowledge retrieval.',
      'Built guardrails that keep voice agents safe at scale: per-agent call-length limits, daily and monthly call-minute limits, and an auto-pause when calls start failing.',
      'Made call results reliable with an idempotent webhook inbox, a reconcile job for lost results, and provider errors surfaced on every failed call.',
      'Deliver CRM integrations, AI assistants and full-stack apps with AI features, hosted on AWS and Linux, working directly with clients.',
    ],
    tech: ['Python', 'PostgreSQL', 'Redis', 'AWS', 'Dograh', 'LangGraph.js', 'RAG'],
  },
  {
    org: 'IITI Drishti CPS Foundation',
    title: 'Junior Full-Stack Developer',
    period: 'Dec 2025 – Jul 2026',
    summary: 'Healthcare digital twin and interoperability engineering on a platform for human health modeling.',
    bullets: [
      'Contributed to a digital twin platform for human health modeling, building workflows for patient-data validation, representation and exchange.',
      'Designed database schemas and API payload contracts for reliable transfer and storage of standardized healthcare data.',
      'Implemented an HL7 FHIR R4 interoperability layer and integrated the ABHA identity framework for patient-data linkage.',
      'Supported on-site deployment validation at AIIMS Delhi, coordinating with clinical and engineering teams.',
      'Maintained SOP-backed workflow documentation and technical handoffs.',
    ],
    tech: ['HL7 FHIR R4', 'ABHA', 'REST APIs'],
  },
  {
    org: 'Varpas Concepts Pvt. Ltd.',
    title: 'Full-Stack Developer',
    period: 'Dec 2024 – Sep 2025',
    summary: 'Full-stack engineering on a multi-tenant Healthcare Information Management System.',
    bullets: [
      'Delivered the system across ingestion, backend services, UI and cloud infrastructure.',
      'Built Node.js and TypeScript services with OAuth2 authorization and tenant-level isolation.',
      'Developed HL7 FHIR R4 REST APIs and optimized MongoDB schemas for high-throughput retrieval.',
      'Automated deployment with GitHub Actions on GCP App Engine, reducing cloud cost by 25% (as reported on my resume).',
    ],
    tech: ['Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'OAuth2', 'GCP', 'GitHub Actions'],
  },
  {
    org: 'Zerobug (Homofer Pvt. Ltd.)',
    title: 'Software Development Engineer',
    period: 'Dec 2023 – Dec 2024',
    summary: 'Software development on the Ampin Energy HRMS and its mobile applications.',
    bullets: [
      'Built a full-stack HRMS for attendance, payroll and the employee lifecycle, serving around 300 employees (as reported on my resume).',
      'Engineered REST APIs and optimized MongoDB models for query efficiency and data integrity.',
      'Implemented role-based access control and automated attendance and payroll processing.',
      'Worked with product and engineering teams on architecture, releases and Flutter app delivery through CI/CD.',
    ],
    tech: ['Flutter', 'Next.js', 'Node.js', 'MongoDB', 'Firebase', 'GitHub Actions'],
  },
]

export const education = [
  { school: 'Vellore Institute of Technology', degree: 'Master of Computer Applications', period: '2022 – 2024', note: '81.8% (CGPA 8.18)' },
  { school: 'Maharshi Dayanand University, Rohtak', degree: 'Bachelor of Computer Applications', period: '2017 – 2020', note: '' },
]

export const achievements = [
  { title: 'Second place, HackTheSpace hackathon', period: 'Aug 2023', detail: 'Blockchain-backed academic credential storage (Ethers.js, Solidity, React, IPFS, Hardhat).' },
  { title: 'Published research', period: '2023 – 2024', detail: 'IEEE ICIIP 2023 paper and a Springer book chapter on NoSQL database forensics.' },
]
