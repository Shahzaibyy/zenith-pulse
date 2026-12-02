import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, MapPin } from 'lucide-react'
import { SERVICES, CITIES, SITE, cityBySlug, serviceBySlug } from '@/lib/seo-data'
import { PageShell, Breadcrumbs, JsonLd, breadcrumbLd, faqLd, ContactCta } from '@/components/site-chrome'

type Props = { params: Promise<{ city: string }> }

export const dynamicParams = false
export function generateStaticParams() {
  return CITIES.map((c) => ({ city: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = cityBySlug((await params).city)
  if (!c) return {}
  const path = `/software-house/${c.slug}`
  const title = `Software House in ${c.name} — POS, Apps & Websites`
  const description = `Zenith Pulse builds POS systems, restaurant, pharmacy, hospital, school and real estate software, mobile apps and websites for businesses in ${c.name}, ${c.province}.`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, type: 'website' },
  }
}

export default async function CityPage({ params }: Props) {
  const c = cityBySlug((await params).city)
  if (!c) notFound()
  const path = `/software-house/${c.slug}`
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Cities', path: '/software-house' }, { name: c.name, path }]
  const focus = c.focus.map(serviceBySlug).filter((x) => x !== undefined)
  const others = SERVICES.filter((s) => !c.focus.includes(s.slug))
  const nearby = c.nearby.map(cityBySlug).filter((x) => x !== undefined)

  const faq = [
    { q: `Do you have an office in ${c.name}?`, a: c.onsite
        ? `Our team is based nearby and visits ${c.name} clients in person for meetings, installation and training.`
        : `Our office is in Islamabad. We work with ${c.name} businesses remotely by WhatsApp and video call, and visit on-site for larger installations.` },
    { q: `What software do you offer in ${c.name}?`, a: `POS systems, restaurant, pharmacy, hospital, school, real estate and mart software, ERP, delivery and merchant apps, mobile apps, websites and AI chatbots.` },
    { q: `How do I get a quote in ${c.name}?`, a: `Message us on WhatsApp at ${SITE.phoneDisplay} with what your business needs. Consultation and quotes are free.` },
  ]

  const localLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Software development in ${c.name}`,
    serviceType: 'Software development',
    url: `${SITE.url}${path}`,
    provider: { '@id': `${SITE.url}/#organization` },
    areaServed: { '@type': 'City', name: c.name, containedInPlace: { '@type': 'AdministrativeArea', name: c.province } },
  }

  return (
    <PageShell>
      <JsonLd data={[breadcrumbLd(crumbs), localLd, faqLd(faq)]} />
      <Breadcrumbs items={crumbs} />
      <p className="eyebrow mb-4 inline-flex items-center gap-1.5"><MapPin size={12} /> {c.name}, {c.province}</p>
      <h1 className="text-[clamp(2.2rem,5vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.035em] mb-6 max-w-4xl text-balance">
        Software house in {c.name}: <span className="accent-text">POS, apps and websites</span>
      </h1>
      <p className="text-lg text-zinc-300 max-w-3xl leading-relaxed mb-12">{c.note}</p>

      <section className="mb-14">
        <h2 className="text-2xl md:text-3xl font-semibold tracking-[-0.02em] mb-6">Popular with {c.name} businesses</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {focus.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="glass-panel glass-hover rounded-3xl p-7 block group">
              <h3 className="text-lg font-semibold mb-2">{s.name} in {c.name}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed mb-4">{s.description}</p>
              <span className="text-sm text-[#1aa7ff] inline-flex items-center gap-1.5">Details <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-14">
        <h2 className="text-xl font-semibold mb-4">Everything else we build in {c.name}</h2>
        <div className="flex flex-wrap gap-2">
          {others.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-sm text-zinc-300 hover:border-[#1aa7ff]/50 hover:text-white">{s.name}</Link>
          ))}
        </div>
      </section>

      <section className="mb-14 max-w-3xl">
        <h2 className="text-2xl font-semibold tracking-[-0.02em] mb-6">Questions from {c.name}</h2>
        <div className="space-y-4">
          {faq.map((f) => (
            <div key={f.q} className="glass-panel rounded-2xl p-6">
              <h3 className="font-semibold mb-2">{f.q}</h3>
              <p className="text-sm text-zinc-400 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {nearby.length > 0 && (
        <section>
          <h2 className="text-xl font-semibold mb-4">Nearby cities</h2>
          <div className="flex flex-wrap gap-2">
            {nearby.map((n) => (
              <Link key={n.slug} href={`/software-house/${n.slug}`} className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-sm text-zinc-300 hover:text-white">
                <MapPin size={13} className="text-[#1aa7ff]" />Software house in {n.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      <ContactCta heading={`Start your project in ${c.name}`} />
    </PageShell>
  )
}
