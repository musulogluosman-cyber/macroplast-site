import Link from 'next/link'
import { SiteShell } from '@/components/site/site-shell'

export const metadata = { title: 'Sayfa bulunamadı | Macroplast Hazar' }

export default function NotFound() {
  return (
    <SiteShell lang="tr">
      <section className="mx-auto max-w-3xl px-4 py-28 text-center sm:px-6">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Bu sayfa bulunamadı</h1>
        <p className="mt-4 text-muted-foreground">Adres değişmiş ya da yanlış yazılmış olabilir.</p>
        <p className="mt-1 text-muted-foreground" lang="en">This page could not be found.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/" className="rounded-md bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground hover:bg-amber-accent">Ana sayfaya dön</Link>
          <Link href="/en" className="rounded-md border border-border px-6 py-3 text-sm font-semibold hover:bg-secondary">English home</Link>
        </div>
      </section>
    </SiteShell>
  )
}
