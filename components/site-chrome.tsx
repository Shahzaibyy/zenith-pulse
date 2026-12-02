import Image from 'next/image'
import Link from 'next/link'
import { Mail, MessageSquare, Phone } from 'lucide-react'
import { SITE, SERVICES, CITIES } from '@/lib/seo-data'

export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE.url}${it.path}` })),
  }
}

export function faqLd(faq: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-zinc-500 mb-8">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((it, i) => (
          <li key={it.path} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden>/</span>}
            {i < items.length - 1 ? <Link href={it.path} className="hover:text-white">{it.name}</Link> : <span className="text-zinc-300">{it.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function SiteHeader() {
  return (
    <header className="nav-glass fixed top-0 inset-x-0 z-50 py-3">
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between gap-4">
        <Link href="/" aria-label="Zenith Pulse home" className="shrink-0">
          <Image src="/zenithpulse-logo-white.svg" alt="Zenith Pulse" width={200} height={53} priority className="h-9 w-auto" />
        </Link>
        <nav className="hidden md:flex items-center gap-1 text-[13px] font-medium">
          {[['/services', 'Services'], ['/software-house', 'Cities'], ['/#team', 'Team'], ['/#contact', 'Contact']].map(([h, l]) => (
            <Link key={h} href={h} className="px-4 py-2 text-zinc-400 hover:text-white rounded-full hover:bg-white/[0.06]">{l}</Link>
          ))}
        </nav>
        <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-primary rounded-full h-10 px-5 text-[13px] inline-flex items-center gap-2">
          <MessageSquare size={15} /> WhatsApp
        </a>
      </div>
    </header>
  )
}

export function ContactCta({ heading = 'Talk to us about your project' }: { heading?: string }) {
  return (
    <section className="glass-panel rounded-[2rem] p-8 md:p-12 text-center mt-16">
      <h2 className="text-2xl md:text-3xl font-semibold tracking-[-0.02em] mb-3">{heading}</h2>
      <p className="text-zinc-400 mb-8">Free consultation and quote. We usually reply within an hour.</p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-primary rounded-full h-12 px-7 inline-flex items-center justify-center gap-2"><MessageSquare size={17} /> WhatsApp us</a>
        <a href={`tel:${SITE.phone}`} className="btn-ghost rounded-full h-12 px-7 inline-flex items-center justify-center gap-2"><Phone size={17} /> {SITE.phoneDisplay}</a>
        <a href={`mailto:${SITE.email}?subject=Project%20Inquiry`} className="btn-ghost rounded-full h-12 px-7 inline-flex items-center justify-center gap-2"><Mail size={17} /> Email</a>
      </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-white/[0.07] py-14 px-6">
      <div className="mx-auto max-w-7xl grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Image src="/zenithpulse-logo-white.svg" alt="Zenith Pulse" width={180} height={48} className="h-9 w-auto mb-5" />
          <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">Software house in Pakistan building POS systems, business software, mobile apps, websites and AI chatbots.</p>
        </div>
        <div>
          <h2 className="text-sm font-semibold mb-5">Software &amp; services</h2>
          <ul className="space-y-2.5">
            {SERVICES.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} className="text-zinc-500 hover:text-[#1aa7ff] text-sm">{s.name}</Link></li>)}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold mb-5">Cities we serve</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
            {CITIES.slice(0, 16).map((c) => <li key={c.slug}><Link href={`/software-house/${c.slug}`} className="text-zinc-500 hover:text-[#1aa7ff] text-sm">{c.name}</Link></li>)}
          </ul>
          <Link href="/software-house" className="inline-block mt-3 text-sm text-[#1aa7ff]">All cities →</Link>
        </div>
        <div className="text-sm space-y-3">
          <h2 className="text-sm font-semibold mb-5">Get in touch</h2>
          <p className="text-xs text-[#1aa7ff]">Islamabad, Pakistan</p>
          <a href={`tel:${SITE.phone}`} className="text-zinc-500 hover:text-white flex items-center gap-1.5"><Phone size={12} /> {SITE.phoneDisplay}</a>
          <p className="text-xs text-[#1aa7ff] pt-2">Dammam, Saudi Arabia</p>
          <a href={`tel:${SITE.phoneKsa}`} className="text-zinc-500 hover:text-white flex items-center gap-1.5"><Phone size={12} /> +966 549 433876</a>
          <a href={`mailto:${SITE.email}`} className="text-zinc-500 hover:text-white flex items-center gap-1.5 break-all pt-2"><Mail size={12} /> {SITE.email}</a>
        </div>
      </div>
      <p className="mx-auto max-w-7xl text-zinc-600 text-xs mt-12 pt-8 border-t border-white/[0.07]">© {new Date().getFullYear()} Zenith Pulse. All rights reserved.</p>
    </footer>
  )
}

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#07080b] text-white overflow-x-hidden">
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="orb top-[-12%] left-[-8%] w-[620px] h-[620px] bg-[#1aa7ff]/15" />
      </div>
      <SiteHeader />
      <main className="relative z-10 pt-32 pb-20 px-6"><div className="mx-auto max-w-6xl">{children}</div></main>
      <SiteFooter />
    </div>
  )
}
