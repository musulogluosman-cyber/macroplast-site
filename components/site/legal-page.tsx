import type { Lang } from '@/lib/site-data'
import { SiteShell } from './site-shell'

export type LegalSection = { heading: string; body: (string | string[])[] }

export function LegalPage({
  lang,
  title,
  updated,
  sections,
  alternates,
}: {
  lang: Lang
  title: string
  updated: string
  sections: LegalSection[]
  alternates: Record<Lang, string>
}) {
  return (
    <SiteShell lang={lang} alternates={alternates}>
      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
        <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">{updated}</p>
        {sections.map((s) => (
          <section key={s.heading} className="mt-10">
            <h2 className="text-xl font-semibold">{s.heading}</h2>
            {s.body.map((b, i) =>
              Array.isArray(b) ? (
                <ul key={i} className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground">
                  {b.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              ) : (
                <p key={i} className="mt-3 leading-relaxed text-muted-foreground">{b}</p>
              ),
            )}
          </section>
        ))}
      </article>
    </SiteShell>
  )
}
