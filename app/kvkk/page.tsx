import { LegalPage } from '@/components/site/legal-page'
import { pageMeta } from '@/lib/seo'
import { contactInfo } from '@/lib/site-data'

const title = 'KVKK Aydınlatma Metni'

export const metadata = pageMeta({
  lang: 'tr',
  title: `${title} | Macroplast Hazar`,
  description: 'Teklif formu ve iletişim kanallarıyla paylaşılan kişisel verilerin işlenmesine ilişkin aydınlatma metni.',
  tr: '/kvkk',
})

export default function Page() {
  return (
    <LegalPage
      lang="tr"
      title={title}
      updated="Son güncelleme: 22 Aralık 2026"
      alternates={{ tr: '/kvkk', en: '/en/privacy' }}
      sections={[
        {
          heading: 'Veri sorumlusu',
          body: [
            `6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) uyarınca veri sorumlusu Macroplast Hazar’dır. Adres: ${contactInfo.address.tr}. E-posta: ${contactInfo.email}. Telefon: ${contactInfo.phone}.`,
          ],
        },
        {
          heading: 'İşlediğimiz veriler',
          body: [
            'Teklif formunu doldurduğunuzda ad soyad, şirket adı, e-posta adresi, paylaşırsanız telefon numarası, mesajınız ve eklediğiniz dosya işlenir. Formda özel nitelikli kişisel veri (sağlık, din, biyometrik veri gibi) paylaşmamanızı rica ederiz.',
          ],
        },
        {
          heading: 'İşleme amaçları ve hukuki sebepler',
          body: [
            'Verileriniz elektronik ortamda, internet sitemizdeki form ile toplanır ve şu amaçlarla işlenir:',
            [
              'Teklif hazırlamak ve sipariş sürecini yürütmek: sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması (KVKK m. 5/2-c).',
              'Sorularınızı yanıtlamak: temel hak ve özgürlüklerinize zarar vermemek kaydıyla meşru menfaatimiz (KVKK m. 5/2-f).',
              'Yasal saklama ve bildirim yükümlülüklerini yerine getirmek: hukuki yükümlülük (KVKK m. 5/2-ç).',
            ],
          ],
        },
        {
          heading: 'Verilerin aktarılması',
          body: [
            'Form içeriği bize e-posta ile ulaşır. Bunun için barındırma hizmeti sağlayıcımız Cloudflare ile e-posta gönderim hizmeti sağlayıcımız Resend’in altyapısı kullanılır. Bu sağlayıcıların sunucuları yurt dışında bulunabilir; aktarım KVKK m. 8 ve m. 9 çerçevesinde yapılır.',
            'Verileriniz reklam amacıyla üçüncü kişilerle paylaşılmaz. Kanunen yetkili kurumların talepleri saklıdır.',
          ],
        },
        {
          heading: 'Saklama süresi',
          body: ['Verileriniz teklif ve varsa sipariş süreci için gereken süre ile ilgili mevzuatta öngörülen saklama süreleri boyunca tutulur, sürenin sonunda silinir, yok edilir veya anonim hâle getirilir.'],
        },
        {
          heading: 'Haklarınız',
          body: [
            'KVKK m. 11 uyarınca şu haklara sahipsiniz:',
            [
              'Kişisel verinizin işlenip işlenmediğini öğrenmek ve buna ilişkin bilgi istemek',
              'İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenmek',
              'Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilmek',
              'Eksik veya yanlış işlenmişse düzeltilmesini istemek',
              'Kanundaki şartlar çerçevesinde silinmesini veya yok edilmesini istemek',
              'Düzeltme ve silme işlemlerinin, verinin aktarıldığı üçüncü kişilere bildirilmesini istemek',
              'Münhasıran otomatik sistemlerle analiz edilmesi sonucu aleyhinize bir sonucun ortaya çıkmasına itiraz etmek',
              'Kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde zararın giderilmesini istemek',
            ],
            `Başvurunuzu yukarıdaki adrese yazılı olarak veya ${contactInfo.email} adresine e-posta ile iletebilirsiniz. Başvurular en geç otuz gün içinde sonuçlandırılır.`,
          ],
        },
      ]}
    />
  )
}
