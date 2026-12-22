'use client'

import { useLanguage } from '@/app/LanguageContext'
import { getProducts } from '@/lib/products'
import { ProductCard } from './product-card'

export function Products() {
  const { lang, t } = useLanguage()

  return (
    <section id="urunler" className="border-y border-border bg-secondary/60 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">{t('products.badge')}</p>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">{t('products.title')}</h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{t('products.description')}</p>
          </div>
          <a href="#iletisim" className="text-sm font-semibold text-primary underline-offset-4 hover:underline">
            {t('products.custom_link')}
          </a>
        </div>

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {getProducts(lang).map((product) => (
            <li key={product.id}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
