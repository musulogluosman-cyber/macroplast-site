export type Lang = 'tr' | 'en'

export const SITE_URL = 'https://macroplast.com.tr'

export const productGroups = ['flans', 'burc', 'musluk', 'ozel'] as const
export type ProductGroup = (typeof productGroups)[number]

export const productGroupLabels: Record<Lang, Record<ProductGroup, string>> = {
  tr: { flans: 'Flanş Contası', burc: 'PTFE Burç', musluk: 'Musluk / Tesisat Contası', ozel: 'Özel İmalat' },
  en: { flans: 'Flange Gasket', burc: 'PTFE Bushing', musluk: 'Valve / Plumbing Gasket', ozel: 'Custom Part' },
}

export const RFQ_SELECT_EVENT = 'rfq:select-product'
export const MAX_FILE_BYTES = 3 * 1024 * 1024
export const FILE_EXTENSIONS = ['pdf', 'dwg', 'dxf', 'step', 'stp', 'jpg', 'jpeg', 'png']

const address = 'Çınardere Mahallesi, Acar Sokak No: 6/A, Pendik / İstanbul'

export const contactInfo = {
  email: 'info@macroplast.com.tr',
  phone: '+90 (216) 393 1711',
  phoneHref: '+902163931711',
  hours: { tr: 'Pazartesi – Cuma: 08:00 – 18:00', en: 'Monday – Friday: 08:00 – 18:00' },
  address: { tr: address, en: `${address}, Türkiye` },
  mapUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
}

export const paths = {
  tr: { home: '/', products: '/urunler', privacy: '/gizlilik', kvkk: '/kvkk' },
  en: { home: '/en', products: '/en/products', privacy: '/en/privacy', kvkk: '/kvkk' },
} as const
