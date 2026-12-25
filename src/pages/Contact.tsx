import { useState } from 'react'
import { CalendarDays, Copy, Mail } from 'lucide-react'
import { Github, Linkedin } from '@/components/ui/brand-icons'
import { PageHero, Section } from '@/components/sections/common'
import { Button } from '@/components/ui/button'
import { Input, Label, Select, Textarea } from '@/components/ui/field'
import { site } from '@/data/site'
import { useDocumentMeta } from '@/hooks/useDocumentMeta'

const topics = ['Voice AI', 'Forward deployed engineering', 'Full-stack build', 'Healthcare integration', 'Something else']

export default function Contact() {
  useDocumentMeta('Contact', 'Contact Kuldeep Singh about voice AI, full-stack and healthcare integration work.', '/contact')
  const [form, setForm] = useState({ name: '', email: '', topic: topics[0], message: '' })
  const [copied, setCopied] = useState<'ok' | 'fail' | null>(null)
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setForm({ ...form, [k]: e.target.value })

  const body = `Hi Kuldeep,\n\n${form.message}\n\n${form.name}\n${form.email}`
  const subject = `${form.topic}: message from ${form.name || 'your portfolio'}`
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${site.email}\nSubject: ${subject}\n\n${body}`)
      setCopied('ok')
    } catch {
      setCopied('fail')
    }
  }

  return (
    <>
      <PageHero eyebrow="Contact" title="Have a Technical Challenge? Let's Talk." intro="Tell me what you are building. This site has no server, so the form opens your email app with the message filled in." />
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <form className="space-y-5 rounded-3xl border border-line bg-surface p-6 sm:p-8" onSubmit={(e) => { e.preventDefault(); window.location.href = mailto }}>
            <div className="grid gap-5 sm:grid-cols-2">
              <div><Label htmlFor="name">Name</Label><Input id="name" required autoComplete="name" value={form.name} onChange={set('name')} /></div>
              <div><Label htmlFor="email">Your email</Label><Input id="email" type="email" required autoComplete="email" value={form.email} onChange={set('email')} /></div>
            </div>
            <div><Label htmlFor="topic">Topic</Label><Select id="topic" value={form.topic} onChange={set('topic')}>{topics.map((t) => <option key={t}>{t}</option>)}</Select></div>
            <div><Label htmlFor="message">Message</Label><Textarea id="message" required value={form.message} onChange={set('message')} /></div>
            <div className="flex flex-wrap gap-3">
              <Button type="submit"><Mail size={16} aria-hidden /> Open in email app</Button>
              <Button type="button" variant="ghost" onClick={copy}><Copy size={16} aria-hidden /> Copy message</Button>
            </div>
            <p className="text-sm text-muted" role="status">
              {copied === 'ok' && 'Message copied. Paste it into an email to '}
              {copied === 'ok' && <a className="text-lime underline" href={`mailto:${site.email}`}>{site.email}</a>}
              {copied === 'fail' && 'Copying was blocked by your browser. Select the text and email it to ' + site.email + '.'}
              {copied === null && 'Nothing is sent from this page. Your email app sends it.'}
            </p>
          </form>
          <aside className="space-y-4">
            {[
              { icon: Mail, label: site.email, href: `mailto:${site.email}` },
              { icon: CalendarDays, label: 'Book a 30 minute call', href: site.calendly },
              { icon: Linkedin, label: 'LinkedIn', href: site.linkedin },
              { icon: Github, label: 'GitHub', href: site.github },
            ].map((l) => (
              <a key={l.label} href={l.href} target={l.href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer" className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-lime/40">
                <l.icon className="text-lime" size={22} aria-hidden /><span className="break-all">{l.label}</span>
              </a>
            ))}
            <p className="px-1 text-sm text-muted">Based in {site.location}. Remote work and any time zone are fine.</p>
          </aside>
        </div>
      </Section>
    </>
  )
}
