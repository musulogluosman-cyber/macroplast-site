'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { useLanguage } from '@/app/LanguageContext'
import { paths, type Lang } from '@/lib/site-data'
import { cn } from '@/lib/utils'
import { Logo } from './logo'

const languages: { code: Lang; name: string }[] = [
  { code: 'tr', name: 'Türkçe' },
  { code: 'en', name: 'English' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const { lang, alternates, quoteHref, t } = useLanguage()
  const home = paths[lang].home

  const navLinks = [
    { href: home, label: t('nav.home') },
    { href: `${home}#hakkimizda`, label: t('nav.about') },
    { href: `${home}#urunler`, label: t('nav.products') },
    { href: `${home}#ptfe`, label: t('nav.material') },
    { href: quoteHref, label: t('nav.contact') },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:gap-6 sm:px-6 lg:px-8">
        <Logo />

        <nav aria-label={t('nav.menu')} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <nav
            aria-label={t('nav.language')}
            className="flex items-center gap-1 rounded-md border border-border bg-secondary/50 p-1 text-xs font-semibold"
          >
            {languages.map(({ code, name }) => (
              <Link
                key={code}
                href={alternates[code]}
                hrefLang={code}
                aria-label={name}
                aria-current={lang === code ? 'true' : undefined}
                className={cn(
                  'rounded px-2.5 py-1.5 transition-all',
                  lang === code
                    ? 'bg-accent text-accent-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {code.toUpperCase()}
              </Link>
            ))}
          </nav>

          <Link
            href={quoteHref}
            className="hidden rounded-md bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground shadow-sm transition-colors hover:bg-amber-accent sm:inline-flex"
          >
            {t('hero.btn_quote')}
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex size-10 items-center justify-center rounded-md border border-border text-foreground transition-colors hover:bg-secondary lg:hidden"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            <span className="sr-only">{open ? t('nav.close') : t('nav.open')}</span>
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label={t('nav.menu')} className="border-t border-border bg-background lg:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-3 py-2.5 text-base font-medium text-foreground transition-colors hover:bg-secondary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href={quoteHref}
                onClick={() => setOpen(false)}
                className="block rounded-md bg-accent px-4 py-3 text-center text-base font-semibold text-accent-foreground"
              >
                {t('hero.btn_quote')}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  )
}
