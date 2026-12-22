import { HomePage } from '@/components/site/home-page'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  lang: 'en',
  title: 'Macroplast Hazar | PTFE Gaskets and Industrial Sealing Solutions',
  description:
    '100% virgin PTFE flange gaskets, bushings and custom sealing parts for plants that need high temperature and chemical resistance. Made in Istanbul, Türkiye.',
  tr: '/',
  en: '/en',
})

export default function Page() {
  return <HomePage lang="en" />
}
