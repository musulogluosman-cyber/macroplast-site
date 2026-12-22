import { HomePage } from '@/components/site/home-page'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  lang: 'tr',
  title: 'Macroplast Hazar | PTFE Conta ve Endüstriyel Sızdırmazlık Çözümleri',
  description:
    'Yüksek sıcaklık, kimyasal direnç ve aşırı basınç gerektiren tesisler için %100 saf PTFE (Teflon) flanş contaları, burçlar ve özel sızdırmazlık çözümleri.',
  tr: '/',
  en: '/en',
})

export default function Page() {
  return <HomePage lang="tr" />
}
