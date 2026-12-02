import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CheckCircle2, MapPin } from 'lucide-react'
import { SERVICES, CITIES, SITE, serviceBySlug } from '@/lib/seo-data'
import { PageShell, Breadcrumbs, JsonLd, breadcrumbLd, faqLd, ContactCta } from '@/components/site-chrome'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = serviceBySlug((await params).slug)
  if (!s) return {}
  const path = `/services/${s.slug}`
  return {
    title: s.title,
    description: s.description,
    keywords: s.keywords,
    alternates: { canonical: path },
    openGraph: { title: s.title, description: s.description, url: path, type: 'website' },
  }
}

export default async function ServicePage({ params }: Props) {
  const s = serviceBySlug((await params).slug)
  if (!s) notFound()
  const path = `/services/${s.slug}`
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: s.name, path }]
  const localCities = CITIES.filter((c) => c.focus.includes(s.slug))
  const related = s.related.map((r) => SERVICES.find((x) => x.slug === r)).filter((x) => x !== undefined)

  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.h1,
    serviceType: s.name,
    description: s.description,
    url: `${SITE.url}${path}`,
    provider: { '@id': `${SITE.url}/#organization` },
    areaServed: [{ '@type': 'Country', name: 'Pakistan' }, ...CITIES.map((c) => ({ '@type': 'City', name: c.name }))],
    audience: { '@type': 'BusinessAudience', audienceType: s.who.join(', ') },
  }

  return (
    <PageShell>
      <JsonLd data={[breadcrumbLd(crumbs), serviceLd, faqLd(s.faq)]} />
      <Breadcrumbs items={crumbs} />
      <p className="eyebrow mb-4">{s.name} · Pakistan</p>
      <h1 className="text-[clamp(2.2rem,5vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.035em] mb-6 max-w-4xl text-balance">{s.h1}</h1>
      <p className="text-lg text-zinc-300 max-w-3xl leading-relaxed mb-12">{s.intro}</p>

      <div className="grid lg:grid-cols-3 gap-4 mb-16">
        <section className="glass-panel rounded-3xl p-7">
          <h2 className="text-lg font-semibold mb-4">Who it’s for</h2>
          <ul className="space-y-2.5">
            {s.who.map((w) => <li key={w} className="flex gap-2 text-sm text-zinc-300"><CheckCircle2 size={15} className="text-[#1aa7ff] shrink-0 mt-0.5" />{w}</li>)}
          </ul>
        </section>
        <section className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
          <h2 className="sr-only">Features</h2>
          {s.features.map((f) => (
            <div key={f.title} className="glass-panel rounded-2xl p-6">
              <h3 className="font-semibold mb-1.5">{f.title}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{f.text}</p>
            </div>
          ))}
        </section>
      </div>

      <section className="mb-16">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-[-0.02em] mb-3">{s.name} across Pakistan</h2>
        <p className="text-zinc-400 max-w-3xl mb-6">
          We set up {s.name.toLowerCase()} for businesses in every city of Pakistan. Clients in Islamabad, Rawalpindi, Attock, Fateh Jang and Chakwal get in-person setup and training; everywhere else is delivered remotely with on-site visits for larger rollouts.
        </p>
        <div className="flex flex-wrap gap-2">
          {(localCities.length ? localCities : CITIES.slice(0, 12)).map((c) => (
            <Link key={c.slug} href={`/software-house/${c.slug}`} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-sm text-zinc-300 hover:border-[#1aa7ff]/50 hover:text-white">
              <MapPin size={13} className="text-[#1aa7ff]" />{c.name}
            </Link>
          ))}
          <Link href="/software-house" className="rounded-full px-3.5 py-1.5 text-sm text-[#1aa7ff]">All cities →</Link>
        </div>
      </section>

      <section className="mb-16 max-w-3xl">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-[-0.02em] mb-6">{s.name}: common questions</h2>
        <div className="space-y-4">
          {s.faq.map((f) => (
            <div key={f.q} className="glass-panel rounded-2xl p-6">
              <h3 className="font-semibold mb-2">{f.q}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-5">Related services</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {related.map((r) => (
            <Link key={r.slug} href={`/services/${r.slug}`} className="glass-panel glass-hover rounded-2xl p-5 block">
              <span className="font-medium">{r.name}</span>
            </Link>
          ))}
        </div>
      </section>

      <ContactCta heading={`Get a quote for ${s.name.toLowerCase()}`} />
    </PageShell>
  )
}
