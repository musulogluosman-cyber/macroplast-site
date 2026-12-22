import { LanguageProvider } from '@/app/LanguageContext'
import { paths, type Lang } from '@/lib/site-data'
import { SiteFooter } from './site-footer'
import { SiteHeader } from './site-header'

export function SiteShell({
  lang,
  alternates = { tr: paths.tr.home, en: paths.en.home },
  hasForm = false,
  children,
}: {
  lang: Lang
  alternates?: Record<Lang, string>
  hasForm?: boolean
  children: React.ReactNode
}) {
  return (
    <LanguageProvider
      lang={lang}
      alternates={alternates}
      quoteHref={hasForm ? '#iletisim' : `${paths[lang].home}#iletisim`}
    >
      <div lang={lang}>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </div>
    </LanguageProvider>
  )
}
