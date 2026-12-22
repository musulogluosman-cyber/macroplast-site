'use client'

import Link from 'next/link'
import { useLanguage } from '@/app/LanguageContext'
import { getProducts } from '@/lib/products'
import { contactInfo, paths } from '@/lib/site-data'
import { Logo } from './logo'

const headingClass = 'font-mono text-xs uppercase tracking-widest text-amber-accent'
const linkClass = 'text-sm text-navy-foreground/75 transition-colors hover:text-navy-foreground'

export function SiteFooter() {
  const { lang, quoteHref, t } = useLanguage()
  const home = paths[lang].home

  const quickLinks = [
    { href: home, label: t('nav.home') },
    { href: `${home}#hakkimizda`, label: t('nav.about') },
    { href: `${home}#urunler`, label: t('nav.products') },
    { href: `${home}#muhendislik`, label: t('nav.services') },
    { href: `${home}#ptfe`, label: t('nav.material') },
    { href: quoteHref, label: t('nav.contact') },
  ]

  return (
    <footer className="bg-navy text-navy-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo inverted className="w-fit" />
          <p className="mt-4 text-sm leading-relaxed text-navy-foreground/65">{t('footer.description')}</p>
        </div>

        <nav aria-label={t('footer.quick_links')}>
          <h2 className={headingClass}>{t('footer.quick_links')}</h2>
          <ul className="mt-4 flex flex-col gap-2.5">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t('footer.products')}>
          <h2 className={headingClass}>{t('footer.products')}</h2>
          <ul className="mt-4 flex flex-col gap-2.5">
            {getProducts(lang).map((p) => (
              <li key={p.id}>
                <Link href={p.href} className={linkClass}>
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={headingClass}>{t('footer.quality_contact')}</h2>
          <ul className="mt-4 flex flex-col gap-2.5">
            <li>
              <a href={`tel:${contactInfo.phoneHref}`} className={linkClass}>
                {contactInfo.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${contactInfo.email}`} className={linkClass}>
                {contactInfo.email}
              </a>
            </li>
            <li>
              <a href={contactInfo.mapUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {contactInfo.address[lang]}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-foreground/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-6 text-xs text-navy-foreground/65 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>{t('footer.rights')}</p>
          <ul className="flex flex-wrap gap-5">
            <li>
              <Link href={paths[lang].privacy} className="hover:text-navy-foreground">
                {t('footer.privacy')}
              </Link>
            </li>
            <li>
              <Link href={paths[lang].kvkk} className="hover:text-navy-foreground">
                {t('footer.kvkk')}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
