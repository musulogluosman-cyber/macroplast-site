import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import tr from '@/public/locales/tr.json'
import en from '@/public/locales/en.json'
import { getProducts, type Product } from '@/lib/products'
import { paths, type Lang } from '@/lib/site-data'
import { Contact } from './contact'
import { SiteShell } from './site-shell'

export function ProductPage({ lang, product }: { lang: Lang; product: Product }) {
  const t = (lang === 'en' ? en : tr).product
  const hrefIn = (l: Lang) => getProducts(l).find((p) => p.id === product.id)!.href
  const others = getProducts(lang).filter((p) => p.id !== product.id)

  return (
    <SiteShell lang={lang} hasForm alternates={{ tr: hrefIn('tr'), en: hrefIn('en') }}>
      <section className="bg-navy text-navy-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
          <div>
            <Link
              href={`${paths[lang].home}#urunler`}
              className="inline-flex items-center gap-2 text-sm text-navy-foreground/70 hover:text-navy-foreground"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              {t.back}
            </Link>
            <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">{product.title}</h1>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-navy-foreground/75">{product.intro}</p>
            <a
              href="#iletisim"
              className="mt-8 inline-flex items-center justify-center rounded-md bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-amber-accent"
            >
              {t.btn_quote}
            </a>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-navy-foreground/10">
            <Image src={product.image} alt={product.title} fill priority className="object-cover" />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div>
            <h2 className="text-xl font-bold tracking-tight">{t.specs}</h2>
            <dl className="mt-5 divide-y divide-border border-y border-border">
              {product.specs.map(([label, value]) => (
                <div key={label} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="font-mono text-sm font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">{t.uses}</h2>
            <ul className="mt-5 divide-y divide-border border-y border-border text-sm">
              {product.uses.map((u) => (
                <li key={u} className="py-3">{u}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">{t.info}</h2>
            <ul className="mt-5 divide-y divide-border border-y border-border text-sm">
              {product.quoteInfo.map((q) => (
                <li key={q} className="py-3">{q}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t.info_note}</p>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold tracking-tight">{t.others}</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {others.map((o) => (
              <li key={o.id}>
                <Link
                  href={o.href}
                  className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40"
                >
                  <span className="relative h-16 w-24 shrink-0 overflow-hidden rounded-md bg-muted">
                    <Image src={o.image} alt="" fill className="object-cover" />
                  </span>
                  <span className="font-semibold">{o.title}</span>
                  <ArrowRight className="ml-auto size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Contact defaultProduct={product.id} />
    </SiteShell>
  )
}
