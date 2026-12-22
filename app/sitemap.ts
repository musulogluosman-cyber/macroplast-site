import type { MetadataRoute } from 'next'
import { getProducts } from '@/lib/products'
import { SITE_URL } from '@/lib/site-data'

export default function sitemap(): MetadataRoute.Sitemap {
  const en = getProducts('en')
  const pairs = [
    { tr: '/', en: '/en' },
    ...getProducts('tr').map((p) => ({ tr: p.href, en: en.find((e) => e.id === p.id)!.href })),
    { tr: '/gizlilik', en: '/en/privacy' },
  ]
  return [
    ...pairs.flatMap((pair) => {
      const languages = { tr: SITE_URL + pair.tr, en: SITE_URL + pair.en }
      return [
        { url: languages.tr, alternates: { languages } },
        { url: languages.en, alternates: { languages } },
      ]
    }),
    { url: `${SITE_URL}/kvkk` },
  ]
}
