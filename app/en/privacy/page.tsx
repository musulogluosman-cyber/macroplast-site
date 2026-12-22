import { LegalPage } from '@/components/site/legal-page'
import { pageMeta } from '@/lib/seo'
import { contactInfo } from '@/lib/site-data'

const title = 'Privacy Policy'

export const metadata = pageMeta({
  lang: 'en',
  title: `${title} | Macroplast Hazar`,
  description: 'What data macroplast.com.tr collects and how it is used.',
  tr: '/gizlilik',
  en: '/en/privacy',
})

export default function Page() {
  return (
    <LegalPage
      lang="en"
      title={title}
      updated="Last updated: 22 December 2026"
      alternates={{ tr: '/gizlilik', en: '/en/privacy' }}
      sections={[
        {
          heading: 'What we collect',
          body: ['You can browse the site without giving us any information. If you send the quote form, we receive the contact details, message and file you provide.'],
        },
        {
          heading: 'How we use it',
          body: ['Only to prepare your quote, answer your questions and handle your order, if you place one. We do not sell your information or share it for advertising.'],
        },
        {
          heading: 'Service providers',
          body: ['The site is hosted by Cloudflare, and form messages are delivered to us by email through Resend. Their servers may be located outside Türkiye.'],
        },
        {
          heading: 'Cookies and measurement',
          body: ['The site does not set advertising or tracking cookies. Cloudflare processes technical data such as IP address and browser details for security and performance.'],
        },
        {
          heading: 'Your rights and contact',
          body: [`Under Turkish data protection law (KVKK, Law No. 6698) you may ask for access to, correction of or deletion of your data. Write to ${contactInfo.email}. Data controller: Macroplast Hazar, ${contactInfo.address.en}.`],
        },
      ]}
    />
  )
}
