import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { SERVICES } from '@/lib/seo-data'
import { PageShell, Breadcrumbs, JsonLd, breadcrumbLd, ContactCta } from '@/components/site-chrome'

export const metadata: Metadata = {
  title: 'Software & IT Services in Pakistan — POS, ERP, Apps, Websites',
  description:
    'All Zenith Pulse services: POS software, restaurant, pharmacy, hospital, school, real estate and mart software, ERP, delivery apps, mobile apps, websites and AI chatbots in Pakistan.',
  alternates: { canonical: '/services' },
}

const crumbs = [{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }]

export default function ServicesIndex() {
  return (
    <PageShell>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <Breadcrumbs items={crumbs} />
      <p className="eyebrow mb-4">Services</p>
      <h1 className="text-[clamp(2.2rem,5vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.035em] mb-5 text-balance">
        Software and IT services for <span className="accent-text">every kind of business</span>
      </h1>
      <p className="text-zinc-400 max-w-2xl leading-relaxed mb-14">
        From a single shop counter to a hospital or a delivery platform, we build, set up and support the software your business runs on, anywhere in Pakistan.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {SERVICES.map((s) => (
          <Link key={s.slug} href={`/services/${s.slug}`} className="glass-panel glass-hover rounded-3xl p-7 block group">
            <h2 className="text-lg font-semibold tracking-tight mb-2">{s.name}</h2>
            <p className="text-sm text-zinc-400 leading-relaxed mb-5">{s.description}</p>
            <span className="text-sm text-[#1aa7ff] inline-flex items-center gap-1.5">Learn more <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></span>
          </Link>
        ))}
      </div>
      <ContactCta />
    </PageShell>
  )
}
