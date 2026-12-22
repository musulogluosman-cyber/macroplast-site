'use client'

import { startTransition, useActionState, useEffect, useState } from 'react'
import Link from 'next/link'
import { CheckCircle2, Loader2, Mail, Send } from 'lucide-react'
import { useLanguage } from '@/app/LanguageContext'
import {
  contactInfo,
  FILE_EXTENSIONS,
  MAX_FILE_BYTES,
  paths,
  productGroupLabels,
  productGroups,
  RFQ_SELECT_EVENT,
  type ProductGroup,
} from '@/lib/site-data'
import type { RfqState } from '@/lib/rfq'
import { cn } from '@/lib/utils'

const initialState: RfqState = { status: 'idle' }

const inputClass =
  'w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-base sm:text-sm text-foreground shadow-xs transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-3 focus:ring-primary/15 aria-[invalid=true]:border-destructive'

function Field({
  id,
  label,
  required,
  error,
  hint,
  className,
  children,
}: {
  id: string
  label: string
  required?: boolean
  error?: string
  hint?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {required && (
          <span className="text-destructive" aria-hidden="true">
            {' *'}
          </span>
        )}
      </label>
      {children}
      {hint && !error && <p className="text-xs text-muted-foreground">{hint}</p>}
      {error && (
        <p id={`${id}-error`} className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}

function buildMailto(data: FormData, product: string) {
  const value = (key: string) => String(data.get(key) ?? '').trim()
  const body = [value('name'), value('company'), value('phone'), product, '', value('message')].join('\n')
  const subject = `Teklif talebi: ${value('company')}`
  return `mailto:${contactInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

export function RfqForm({ defaultProduct }: { defaultProduct?: ProductGroup }) {
  const { lang, t } = useLanguage()
  const [product, setProduct] = useState<string>(defaultProduct ?? '')
  const [fileError, setFileError] = useState(false)
  const [mailto, setMailto] = useState('')

  const [state, formAction, pending] = useActionState(async (_prev: RfqState, data: FormData): Promise<RfqState> => {
    try {
      const res = await fetch('/api/teklif', { method: 'POST', body: data })
      return (await res.json()) as RfqState
    } catch {
      return {
        status: 'error',
        failed: true,
        message:
          lang === 'en'
            ? `Your request could not be sent. Please send it by email or call us at ${contactInfo.phone}.`
            : `Talebiniz iletilemedi. Lütfen e-posta ile gönderin ya da ${contactInfo.phone} numarasından bizi arayın.`,
      }
    }
  }, initialState)

  useEffect(() => {
    const onSelect = (e: Event) => setProduct((e as CustomEvent<string>).detail)
    window.addEventListener(RFQ_SELECT_EVENT, onSelect)
    return () => window.removeEventListener(RFQ_SELECT_EVENT, onSelect)
  }, [])

  if (state.status === 'success') {
    return (
      <div role="status" className="flex flex-col items-center justify-center py-12 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <CheckCircle2 className="size-7" aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-xl font-semibold">{t('rfq.success_title')}</h3>
        <p className="mt-2 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">{state.message}</p>
      </div>
    )
  }

  const e = state.errors ?? {}
  const describe = (key: keyof typeof e) => (e[key] ? { 'aria-invalid': true, 'aria-describedby': `${key}-error` } : {})

  return (
    <form
      noValidate
      className="grid gap-5 sm:grid-cols-2"
      onSubmit={(ev) => {
        ev.preventDefault()
        if (fileError) return
        const data = new FormData(ev.currentTarget)
        setMailto(buildMailto(data, productGroupLabels[lang][product as ProductGroup] ?? ''))
        startTransition(() => formAction(data))
      }}
    >
      <input type="hidden" name="lang" value={lang} />
      <div className="hidden" aria-hidden="true">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <Field id="name" label={t('rfq.name')} required error={e.name}>
        <input
          id="name"
          name="name"
          autoComplete="name"
          required
          className={inputClass}
          placeholder={t('rfq.name_placeholder')}
          {...describe('name')}
        />
      </Field>

      <Field id="company" label={t('rfq.company')} required error={e.company}>
        <input
          id="company"
          name="company"
          autoComplete="organization"
          required
          className={inputClass}
          placeholder={t('rfq.company_placeholder')}
          {...describe('company')}
        />
      </Field>

      <Field id="email" label={t('rfq.email')} required error={e.email}>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className={inputClass}
          placeholder={t('rfq.email_placeholder')}
          {...describe('email')}
        />
      </Field>

      <Field id="phone" label={t('rfq.phone')} error={e.phone}>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          className={inputClass}
          placeholder={t('rfq.phone_placeholder')}
          {...describe('phone')}
        />
      </Field>

      <Field id="product" label={t('rfq.product_group')} required error={e.product} className="sm:col-span-2">
        <select
          id="product"
          name="product"
          required
          value={product}
          onChange={(ev) => setProduct(ev.target.value)}
          className={inputClass}
          {...describe('product')}
        >
          <option value="" disabled>
            {t('rfq.select_product')}
          </option>
          {productGroups.map((g) => (
            <option key={g} value={g}>
              {productGroupLabels[lang][g]}
            </option>
          ))}
        </select>
      </Field>

      <Field id="message" label={t('rfq.message')} required error={e.message} className="sm:col-span-2">
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className={cn(inputClass, 'resize-y')}
          placeholder={t('rfq.message_placeholder')}
          {...describe('message')}
        />
      </Field>

      <Field
        id="file"
        label={t('rfq.file')}
        hint={t('rfq.file_hint')}
        error={e.file ?? (fileError ? t('rfq.file_hint') : undefined)}
        className="sm:col-span-2"
      >
        <input
          id="file"
          name="file"
          type="file"
          accept={FILE_EXTENSIONS.map((x) => `.${x}`).join(',')}
          onChange={(ev) => {
            const f = ev.target.files?.[0]
            const ext = f?.name.split('.').pop()?.toLowerCase() ?? ''
            setFileError(!!f && (f.size > MAX_FILE_BYTES || !FILE_EXTENSIONS.includes(ext)))
          }}
          className={cn(
            inputClass,
            'file:mr-3 file:rounded file:border-0 file:bg-secondary file:px-3 file:py-1 file:text-sm file:font-medium',
          )}
          {...(fileError || e.file ? { 'aria-invalid': true, 'aria-describedby': 'file-error' } : {})}
        />
      </Field>

      <div className="flex flex-col gap-4 sm:col-span-2">
        <div aria-live="polite">
          {state.status === 'error' && !pending && (
            <div className="rounded-md border border-destructive/30 bg-destructive/5 p-4 text-sm">
              <p>{state.message}</p>
              {state.failed && (
                <a href={mailto} className="mt-3 inline-flex items-center gap-2 font-semibold text-primary underline underline-offset-4">
                  <Mail className="size-4" aria-hidden="true" />
                  {t('rfq.fallback_btn')}
                </a>
              )}
            </div>
          )}
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-relaxed text-muted-foreground">
            {t('rfq.privacy_note')}{' '}
            <Link href={lang === 'en' ? paths.en.privacy : paths.tr.kvkk} className="underline underline-offset-2 hover:text-foreground">
              {t('rfq.kvkk_link')}
            </Link>
          </p>
          <button
            type="submit"
            disabled={pending}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-navy disabled:opacity-70"
          >
            {pending ? (
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            ) : (
              <Send className="size-4" aria-hidden="true" />
            )}
            {t('rfq.submit_btn')}
          </button>
        </div>
      </div>
    </form>
  )
}
