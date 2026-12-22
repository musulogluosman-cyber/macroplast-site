'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Send } from 'lucide-react'
import { useLanguage } from '@/app/LanguageContext'
import type { Product } from '@/lib/products'
import { RFQ_SELECT_EVENT } from '@/lib/site-data'

export function ProductCard({ product }: { product: Product }) {
  const { t } = useLanguage()

  function requestQuote() {
    window.dispatchEvent(new CustomEvent(RFQ_SELECT_EVENT, { detail: product.id }))
    document.getElementById('iletisim')?.scrollIntoView()
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/5">
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.tags.map((tag) => (
            <span
              key={tag}
              className="rounded border border-white/40 bg-white/80 px-2 py-0.5 font-mono text-[0.68rem] font-medium uppercase tracking-wide text-navy backdrop-blur-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold leading-snug">
          <Link href={product.href} className="hover:text-primary hover:underline underline-offset-4">
            {product.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.description}</p>

        <dl className="mt-5 divide-y divide-border border-y border-border">
          {product.specs.map(([label, value]) => (
            <div key={label} className="flex items-baseline justify-between gap-4 py-2">
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="font-mono text-sm font-medium">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto flex gap-2 pt-6">
          <Link
            href={product.href}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-border px-3 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
          >
            {t('product.btn_page')}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={requestQuote}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-accent px-3 py-2.5 text-sm font-semibold text-accent-foreground transition-colors hover:bg-amber-accent"
          >
            {t('product.btn_quote')}
            <Send className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  )
}
