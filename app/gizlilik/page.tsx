import { LegalPage } from '@/components/site/legal-page'
import { pageMeta } from '@/lib/seo'
import { contactInfo } from '@/lib/site-data'

const title = 'Gizlilik Politikası'

export const metadata = pageMeta({
  lang: 'tr',
  title: `${title} | Macroplast Hazar`,
  description: 'macroplast.com.tr sitesinde hangi verilerin toplandığı ve nasıl kullanıldığı.',
  tr: '/gizlilik',
  en: '/en/privacy',
})

export default function Page() {
  return (
    <LegalPage
      lang="tr"
      title={title}
      updated="Son güncelleme: 22 Aralık 2026"
      alternates={{ tr: '/gizlilik', en: '/en/privacy' }}
      sections={[
        {
          heading: 'Hangi bilgileri alıyoruz?',
          body: ['Siteyi gezmek için bilgi vermeniz gerekmez. Teklif formunu gönderirseniz yazdığınız iletişim bilgileri, mesajınız ve eklediğiniz dosya bize ulaşır.'],
        },
        {
          heading: 'Ne için kullanıyoruz?',
          body: ['Yalnızca size teklif hazırlamak, sorularınızı yanıtlamak ve varsa siparişinizi yürütmek için. Bilgilerinizi satmayız ve reklam için paylaşmayız.'],
        },
        {
          heading: 'Çerezler ve ölçüm',
          body: ['Sitemiz reklam veya takip çerezi yerleştirmez. Siteyi barındıran Cloudflare, güvenlik ve performans için IP adresi ve tarayıcı bilgisi gibi teknik verileri işler.'],
        },
        {
          heading: 'Dış bağlantılar',
          body: ['Harita bağlantısı sizi Google Haritalar’a götürür. Orada Google’ın kendi gizlilik kuralları geçerlidir.'],
        },
        {
          heading: 'Haklarınız ve iletişim',
          body: [`Kişisel verilerinizle ilgili haklarınız KVKK Aydınlatma Metni’nde yer alır. Sorularınız için ${contactInfo.email} adresine yazabilirsiniz.`],
        },
      ]}
    />
  )
}
