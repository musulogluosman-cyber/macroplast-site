import type { Metadata } from 'next'
import type { Lang } from './site-data'

export function pageMeta({
  lang,
  title,
  description,
  tr,
  en,
}: {
  lang: Lang
  title: string
  description: string
  tr?: string
  en?: string
}): Metadata {
  const url = (lang === 'tr' ? tr : en) ?? '/'
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: tr && en ? { tr, en, 'x-default': tr } : undefined,
    },
    openGraph: {
      type: 'website',
      siteName: 'Macroplast Hazar',
      locale: lang === 'tr' ? 'tr_TR' : 'en_US',
      title,
      description,
      url,
      images: [{ url: '/images/paylasim.jpg', width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image' },
  }
}
