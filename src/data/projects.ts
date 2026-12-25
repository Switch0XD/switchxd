export type Project = {
  slug: string
  index: string
  title: string
  domain: string
  blurb: string
  accent: 'lime' | 'cyan'
  layout: 'wide' | 'half'
  overview: string
  problem: string
  challenges: string[]
  architecture: { label: string; nodes: string[] }[]
  approach: string
  implementations: string[]
  stack: string[]
  security: string[]
  results: string[]
  contribution: string
  teamNote: string
  disclosure?: string
  related: string[]
}

export const projects: Project[] = [
  {
    slug: 'charakdt',
    index: '01',
    title: 'CharakDT',
    domain: 'Healthcare digital twin and interoperability',
    blurb: 'A human health digital twin platform: patient-data validation, HL7 FHIR R4 exchange and ABHA identity linkage.',
    accent: 'cyan',
    layout: 'wide',
    overview:
      'CharakDT is a digital twin platform for human health modeling built at IITI Drishti CPS Foundation. My work covered the data layer that lets clinical data move between systems in a standard, checkable form.',
    problem:
      'Clinical data arrives in different shapes from different sources. A digital twin is only as good as that data, so it has to be validated, represented consistently and exchanged without losing meaning.',
    challenges: [
      'Representing patient data in a standard form that other health systems can read.',
      'Linking a patient across systems through the national ABHA identity framework.',
      'Validating the platform on site with clinical and engineering teams.',
    ],
    architecture: [
      { label: 'Sources', nodes: ['Clinical systems', 'Device and form data'] },
      { label: 'Validation', nodes: ['Payload contracts', 'Validation workflows'] },
      { label: 'Interoperability', nodes: ['HL7 FHIR R4 layer', 'ABHA identity linkage'] },
      { label: 'Platform', nodes: ['Standardized storage', 'Digital twin models'] },
    ],
    approach:
      'Define the contract first, then validate every payload against it, then expose and consume the data through FHIR R4 resources. Documentation and SOPs kept the workflow repeatable for the team.',
    implementations: [
      'Database schemas and API payload contracts for reliable transfer and storage of standardized healthcare data.',
      'An HL7 FHIR R4 interoperability layer.',
      'ABHA identity framework integration for secure patient-data linkage.',
      'Workflows for patient-data validation, representation and exchange.',
      'SOP-backed workflow documentation and technical handoffs.',
    ],
    stack: ['HL7 FHIR R4', 'ABHA', 'REST APIs', 'API payload contracts'],
    security: ['Patient data handled under standardized, validated contracts.', 'Identity linkage through the ABHA framework rather than ad hoc matching.'],
    results: ['Supported on-site deployment validation at AIIMS Delhi.'],
    contribution:
      'I worked on the data schemas, payload contracts, the FHIR R4 layer, ABHA integration and deployment-validation support.',
    teamNote: 'This was a team platform. Other engineers and clinicians worked on the wider system.',
    related: ['hims', 'hire-stella'],
  },
  {
    slug: 'hims',
    index: '02',
    title: 'Healthcare Information Management System',
    domain: 'Enterprise healthcare SaaS',
    blurb: 'A multi-tenant healthcare platform with tenant isolation, OAuth2 access control and FHIR R4 APIs, deployed on Google Cloud.',
    accent: 'lime',
    layout: 'half',
    overview:
      'A multi-tenant Healthcare Information Management System built at Varpas Concepts, delivered across ingestion, backend services, UI and cloud infrastructure.',
    problem:
      'Many healthcare organizations need the same product while keeping their data strictly apart, with access rules that match who they are and what they may do.',
    challenges: [
      'Keeping each tenant isolated while sharing one platform.',
      'Authorizing access with OAuth2 and role-based rules.',
      'Exposing health data through standard FHIR R4 APIs.',
      'Keeping cloud cost under control as the platform grew.',
    ],
    architecture: [
      { label: 'Client', nodes: ['Next.js and React UI'] },
      { label: 'Access', nodes: ['OAuth2 authorization', 'Role-based access control'] },
      { label: 'Services', nodes: ['Node.js and TypeScript APIs', 'FHIR R4 REST layer'] },
      { label: 'Data and cloud', nodes: ['MongoDB (tenant-scoped)', 'GCP App Engine', 'GitHub Actions'] },
    ],
    approach:
      'Put tenant identity into every request, enforce it in the service layer, and automate deployment so releases stay repeatable and cheap to run.',
    implementations: [
      'Node.js and TypeScript services with OAuth2 authorization and tenant-level isolation.',
      'HL7 FHIR R4 REST APIs.',
      'MongoDB schemas optimized for high-throughput retrieval.',
      'Automated deployment with GitHub Actions on GCP App Engine.',
      'Role-based access, Firebase authentication and per-tenant feature management.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'MongoDB', 'OAuth2', 'Firebase Auth', 'GCP App Engine', 'GitHub Actions'],
    security: ['Tenant-level data isolation.', 'OAuth2 authorization and role-based access control.'],
    results: ['Cloud operating cost reduced by 25% (figure from my resume).'],
    contribution: 'I built backend services, the FHIR API layer, tenant isolation and the deployment automation.',
    teamNote: 'I worked with a product team on requirements and releases.',
    related: ['charakdt', 'ampin-hrms'],
  },
  {
    slug: 'ampin-hrms',
    index: '03',
    title: 'Ampin Energy HRMS',
    domain: 'HR technology and workforce management',
    blurb: 'A full-stack HRMS with a mobile app and admin portal for attendance, payroll and the employee lifecycle.',
    accent: 'lime',
    layout: 'half',
    overview:
      'A human resource management system for Ampin Energy, built at Zerobug (Homofer). It covered employee management, attendance automation, payroll processing and a mobile app.',
    problem:
      'Attendance, leave and payroll were manual. The company needed one system that employees use from their phones and administrators run from a portal.',
    challenges: [
      'Accurate attendance across web and mobile.',
      'Payroll processing driven by attendance data.',
      'Different permissions for employees, managers and administrators.',
    ],
    architecture: [
      { label: 'Clients', nodes: ['Flutter mobile app', 'Next.js admin portal'] },
      { label: 'API', nodes: ['Node.js REST APIs', 'Role-based access control'] },
      { label: 'Data and automation', nodes: ['MongoDB', 'Firebase', 'Attendance and payroll jobs'] },
      { label: 'Delivery', nodes: ['GitHub Actions CI/CD'] },
    ],
    approach:
      'Model roles first, build the APIs both clients share, then automate the repetitive parts: attendance capture and payroll calculation.',
    implementations: [
      'Full-stack HRMS for attendance, payroll and the employee lifecycle.',
      'REST APIs with MongoDB models tuned for query efficiency and data integrity.',
      'Role-based access control.',
      'Automated attendance and payroll processing.',
      'Flutter app delivery through CI/CD.',
    ],
    stack: ['Flutter', 'Next.js', 'Node.js', 'MongoDB', 'Firebase', 'REST APIs', 'GitHub Actions'],
    security: ['Role-based permissions for each user type.'],
    results: ['Built for around 300 employees (figure from my resume).'],
    contribution: 'I worked on the APIs, data models, access control and automation, and on app delivery with the team.',
    teamNote: 'This was a team project with product and mobile engineers.',
    related: ['hims', 'hire-stella'],
  },
  {
    slug: 'hire-stella',
    index: '04',
    title: 'Hire-Stella Voice AI Ecosystem',
    domain: 'Conversational AI and voice automation',
    blurb: 'AI outbound voice and assistant platforms: voice agents, campaign runner, compliance gates and per-tenant data isolation.',
    accent: 'cyan',
    layout: 'wide',
    overview:
      'Two related platforms: an AI outbound sales platform where voice agents call leads and email sequences follow up, and an AI-assistant platform with LangGraph.js agents and an embeddable chat widget.',
    problem:
      'Voice agents can fail quietly: a call connects and drops in seconds, a result never arrives, or calls run long and burn minutes. The platform needs to notice, limit and recover.',
    challenges: [
      'Results arrive by webhook, and a dropped webhook leaves a call stuck "in progress".',
      'Keeping call length and daily or monthly minutes under control.',
      'Pausing automatically when calls start failing.',
      'Keeping every customer\u2019s data separate.',
    ],
    architecture: [
      { label: 'Agents', nodes: ['Voice agents on Dograh', 'LangGraph.js assistants'] },
      { label: 'Orchestration', nodes: ['Campaign runner (worker)', 'Redis job queue'] },
      { label: 'Control', nodes: ['Compliance gates', 'Call-minute limits and auto-pause'] },
      { label: 'Reliability', nodes: ['Idempotent webhook inbox', 'Reconcile job'] },
      { label: 'Data', nodes: ['PostgreSQL row-level security', 'Audit log'] },
    ],
    approach:
      'Treat every call result as something that might be lost or repeated, and every agent as something that might misbehave: store results once, reconcile what is missing, and cap what an agent can spend.',
    implementations: [
      'An idempotent webhook inbox keyed by delivery id, with retries, plus a reconcile job for results that never arrived.',
      'Keeping only what the agent captured from a call, and surfacing the provider\u2019s real error on failed calls.',
      'Per-agent maximum call length, and daily and monthly call-minute limits that pause campaigns without failing leads.',
      'An auto-pause rule for when a high share of recent calls fail or end within seconds.',
      'Campaign messages that re-check the campaign before sending, so paused or cancelled campaigns stop at once.',
      'The AI-assistant onboarding wizard and embeddable chat widget.',
    ],
    stack: ['Python', 'TypeScript', 'PostgreSQL', 'Redis', 'Dograh', 'LangGraph.js', 'RAG', 'React'],
    security: [
      'Per-tenant data isolation with Postgres row-level security.',
      'Audit logging and compliance gates before calls are placed.',
    ],
    results: ['No public metrics. These are private company repositories.'],
    contribution:
      'I worked on the calling, campaign and compliance side and on the assistant onboarding and chat widget.',
    teamNote: 'This is a team product. I describe my part only, and I can walk through it live.',
    disclosure:
      'Both platforms are private company repositories, so this page describes them at a high level with no code or client details.',
    related: ['charakdt', 'hims'],
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
