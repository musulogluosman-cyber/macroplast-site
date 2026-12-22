import { notFound } from 'next/navigation'
import { ProductPage } from '@/components/site/product-page'
import { findProduct, getProducts } from '@/lib/products'
import { pageMeta } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return getProducts('tr').map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  const product = findProduct('tr', (await params).slug)
  if (!product) return {}
  const hrefIn = (l: 'tr' | 'en') => getProducts(l).find((p) => p.id === product.id)!.href
  return pageMeta({
    lang: 'tr',
    title: `${product.title} | Macroplast Hazar`,
    description: product.intro,
    tr: hrefIn('tr'),
    en: hrefIn('en'),
  })
}

export default async function Page({ params }: Props) {
  const product = findProduct('tr', (await params).slug)
  if (!product) notFound()
  return <ProductPage lang="tr" product={product} />
}
