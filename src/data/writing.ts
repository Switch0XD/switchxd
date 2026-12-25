export type Article = { slug: string; title: string; date: string; summary: string; tags: string[]; body: string[] }
export type Episode = {
  slug: string
  title: string
  guest: string
  date: string
  summary: string
  cover?: string
  embedUrl?: string
  listenUrl?: string
}

// Real, publicly published writing only. Add entries here as they are published.
export const articles: Article[] = []

// Real, publicly published episodes only. Add entries here as they are published.
export const episodes: Episode[] = []

export const research = [
  {
    title: 'A New Forensic Framework for NoSQL Databases: Wide-Column as Case Studies',
    venue: 'IEEE, 2023 Seventh International Conference on Image Information Processing (ICIIP)',
    year: '2023',
    summary: 'A six-phase forensic investigation framework for wide-column NoSQL databases, with a Cassandra case study.',
    url: 'https://ieeexplore.ieee.org/document/10537755',
  },
  {
    title: 'Building Resilient Digital Forensic Frameworks for NoSQL Database: Harnessing the Blockchain and Quantum Technology',
    venue: 'Springer, Sustainable Security Practices Using Blockchain, Quantum and Post-Quantum Technologies for Real Time Applications',
    year: '2024',
    summary: 'A book chapter on blockchain-backed logging and quantum-resilience analysis for digital evidence chains.',
    url: 'https://lnkd.in/gJtSEdKj',
  },
]
