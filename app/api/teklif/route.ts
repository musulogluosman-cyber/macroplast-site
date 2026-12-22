import { Buffer } from 'node:buffer'
import {
  contactInfo,
  FILE_EXTENSIONS,
  MAX_FILE_BYTES,
  productGroupLabels,
  productGroups,
  type ProductGroup,
} from '@/lib/site-data'
import type { RfqState } from '@/lib/rfq'

// Cloudflare Pages yalnızca edge çalışma ortamını destekler
export const runtime = 'edge'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^[+\d][\d\s()-]{6,19}$/

const texts = {
  tr: {
    name: 'Lütfen adınızı ve soyadınızı girin.',
    company: 'Lütfen şirket adını girin.',
    email: 'Geçerli bir e-posta adresi girin.',
    phone: 'Geçerli bir telefon numarası girin.',
    product: 'Lütfen bir ürün grubu seçin.',
    message: 'Lütfen talebinizi kısaca açıklayın (en az 10 karakter).',
    file: 'Dosya PDF, DWG, DXF, STEP, JPG veya PNG olmalı ve 3 MB’ı geçmemeli.',
    check: 'Lütfen işaretli alanları kontrol edin.',
    failed: `Talebiniz şu an iletilemedi. Lütfen e-posta ile gönderin ya da ${contactInfo.phone} numarasından bizi arayın.`,
    success: (email: string) => `Teşekkürler! Teklif talebiniz bize ulaştı. Size ${email} adresinden dönüş yapacağız.`,
  },
  en: {
    name: 'Please enter your full name.',
    company: 'Please enter your company name.',
    email: 'Please enter a valid email address.',
    phone: 'Please enter a valid phone number.',
    product: 'Please select a product group.',
    message: 'Please describe your request briefly (at least 10 characters).',
    file: 'The file must be a PDF, DWG, DXF, STEP, JPG or PNG and no larger than 3 MB.',
    check: 'Please check the highlighted fields.',
    failed: `Your request could not be sent right now. Please send it by email or call us at ${contactInfo.phone}.`,
    success: (email: string) => `Thank you! We have received your request and will reply to ${email}.`,
  },
}

function field(formData: FormData, key: string, max: number) {
  return String(formData.get(key) ?? '').trim().slice(0, max)
}

async function submitRfq(formData: FormData): Promise<RfqState> {
  const lang = formData.get('lang') === 'en' ? 'en' : 'tr'
  const tx = texts[lang]
  const data = {
    name: field(formData, 'name', 120),
    company: field(formData, 'company', 160),
    email: field(formData, 'email', 200),
    phone: field(formData, 'phone', 25),
    product: field(formData, 'product', 60),
    message: field(formData, 'message', 3000),
  }
  const upload = formData.get('file')
  const file = upload instanceof File && upload.size > 0 ? upload : null

  // Ziyaretçinin görmediği alan; doluysa gönderen bottur.
  if (field(formData, 'website', 100)) return { status: 'error', failed: true, message: tx.failed }

  const errors: RfqState['errors'] = {}
  if (data.name.length < 2) errors.name = tx.name
  if (data.company.length < 2) errors.company = tx.company
  if (!EMAIL_RE.test(data.email)) errors.email = tx.email
  if (data.phone && !PHONE_RE.test(data.phone)) errors.phone = tx.phone
  if (!(productGroups as readonly string[]).includes(data.product)) errors.product = tx.product
  if (data.message.length < 10) errors.message = tx.message
  if (file) {
    const ext = file.name.split('.').pop()?.toLowerCase() ?? ''
    if (file.size > MAX_FILE_BYTES || !FILE_EXTENSIONS.includes(ext)) errors.file = tx.file
  }
  if (Object.keys(errors).length > 0) return { status: 'error', message: tx.check, errors }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('Teklif formu: RESEND_API_KEY tanımlı değil, talep iletilemedi.')
    return { status: 'error', failed: true, message: tx.failed }
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.RFQ_FROM || 'Macroplast Web <web@macroplast.com.tr>',
        to: [process.env.RFQ_TO || contactInfo.email],
        reply_to: data.email,
        subject: `Teklif talebi: ${data.company}`.replace(/\s+/g, ' '),
        text: [
          `Ad Soyad: ${data.name}`,
          `Şirket: ${data.company}`,
          `E-posta: ${data.email}`,
          `Telefon: ${data.phone || '-'}`,
          `Ürün grubu: ${productGroupLabels.tr[data.product as ProductGroup]}`,
          `Form dili: ${lang.toUpperCase()}`,
          `Ek dosya: ${file ? file.name : '-'}`,
          '',
          data.message,
        ].join('\n'),
        attachments: file
          ? [{ filename: file.name, content: Buffer.from(await file.arrayBuffer()).toString('base64') }]
          : undefined,
      }),
    })
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`)
  } catch (err) {
    console.error('Teklif formu gönderilemedi:', err)
    return { status: 'error', failed: true, message: tx.failed }
  }

  return { status: 'success', message: tx.success(data.email) }
}

export async function POST(request: Request) {
  let formData: FormData
  try {
    formData = await request.formData()
  } catch {
    return Response.json({ status: 'error', failed: true, message: texts.tr.failed } satisfies RfqState, { status: 400 })
  }
  return Response.json(await submitRfq(formData))
}
