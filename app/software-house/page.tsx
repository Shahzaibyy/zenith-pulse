import type { Metadata } from 'next'
import Link from 'next/link'
import { MapPin } from 'lucide-react'
import { CITIES } from '@/lib/seo-data'
import { PageShell, Breadcrumbs, JsonLd, breadcrumbLd, ContactCta } from '@/components/site-chrome'

export const metadata: Metadata = {
  title: 'Software House in Every City of Pakistan',
  description:
    'Zenith Pulse serves businesses in Islamabad, Rawalpindi, Lahore, Karachi, Faisalabad, Sialkot, Attock, Fateh Jang, Chakwal and every city of Pakistan with POS, software, apps and websites.',
  alternates: { canonical: '/software-house' },
}

const crumbs = [{ name: 'Home', path: '/' }, { name: 'Cities', path: '/software-house' }]

export default function CitiesIndex() {
  const provinces = Array.from(new Set(CITIES.map((c) => c.province)))
  return (
    <PageShell>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <Breadcrumbs items={crumbs} />
      <p className="eyebrow mb-4">Where we work</p>
      <h1 className="text-[clamp(2.2rem,5vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.035em] mb-5 text-balance">
        A software house for <span className="accent-text">every city in Pakistan</span>
      </h1>
      <p className="text-zinc-400 max-w-2xl leading-relaxed mb-14">
        Based in Islamabad, with our own delivery platform running in Attock and Fateh Jang. We visit clients in person across the Islamabad–Attock–Chakwal region and work with businesses in every other city remotely.
      </p>
      {provinces.map((p) => (
        <section key={p} className="mb-10">
          <h2 className="text-lg font-semibold mb-4">{p}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {CITIES.filter((c) => c.province === p).map((c) => (
              <Link key={c.slug} href={`/software-house/${c.slug}`} className="glass-panel glass-hover rounded-2xl p-4 flex items-center gap-2.5">
                <MapPin size={15} className="text-[#1aa7ff] shrink-0" />
                <span className="text-sm font-medium">Software house in {c.name}</span>
              </Link>
            ))}
          </div>
        </section>
      ))}
      <ContactCta heading="Your city isn’t listed? We still work there." />
    </PageShell>
  )
}
