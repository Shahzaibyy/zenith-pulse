import HomePage from '@/components/home-page'
import { JsonLd, faqLd } from '@/components/site-chrome'
import { HOME_FAQ } from '@/lib/seo-data'

export default function Page() {
  return (
    <>
      <JsonLd data={faqLd(HOME_FAQ)} />
      <HomePage />
    </>
  )
}
