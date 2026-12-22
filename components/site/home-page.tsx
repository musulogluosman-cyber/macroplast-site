import { contactInfo, SITE_URL, type Lang } from '@/lib/site-data'
import { About } from './about'
import { Contact } from './contact'
import { Engineering } from './engineering'
import { Hero } from './hero'
import { Products } from './products'
import { PtfeInfo } from './ptfe-info'
import { SiteShell } from './site-shell'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Macroplast Hazar',
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  image: `${SITE_URL}/images/paylasim.jpg`,
  email: contactInfo.email,
  telephone: contactInfo.phoneHref,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Çınardere Mahallesi, Acar Sokak No: 6/A',
    addressLocality: 'Pendik',
    addressRegion: 'İstanbul',
    addressCountry: 'TR',
  },
  openingHours: 'Mo-Fr 08:00-18:00',
}

export function HomePage({ lang }: { lang: Lang }) {
  return (
    <SiteShell lang={lang} hasForm>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <About />
      <Products />
      <Engineering />
      <PtfeInfo lang={lang} />
      <Contact />
    </SiteShell>
  )
}
