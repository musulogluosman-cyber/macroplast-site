import { Check, X } from 'lucide-react'
import type { Lang } from '@/lib/site-data'

const content = {
  tr: {
    badge: 'Malzeme Bilgisi',
    title: 'PTFE neye dayanır, neye dayanmaz?',
    intro: 'Saf PTFE, endüstride kullanılan kimyasalların neredeyse tamamına dayanır. Birkaç istisnası vardır.',
    media: 'Ortam',
    result: 'Saf PTFE',
    ok: 'Uygun',
    no: 'Uygun değil',
    rows: [
      ['Sülfürik, hidroklorik, nitrik ve hidroflorik asit', true],
      ['Sodyum ve potasyum hidroksit çözeltileri', true],
      ['Aseton, toluen, alkoller ve diğer çözücüler', true],
      ['Yağ, yakıt ve hidrolik akışkanlar', true],
      ['Su ve buhar (260°C altında)', true],
      ['Eriyik alkali metaller (sodyum, potasyum)', false],
      ['Yüksek sıcaklıkta flor gazı ve klor triflorür', false],
    ] as [string, boolean][],
    note: 'Genel malzeme bilgisidir. Uygunluk derişim, sıcaklık ve basınçla değişir; seçim yapmadan önce çalışma koşullarınızı bize iletin.',
    faqTitle: 'Sık Sorulan Sorular',
    faq: [
      ['Teklif için hangi bilgiler gerekiyor?', 'Ölçü (DN ya da iç/dış çap ve kalınlık), adet, akışkan, çalışma sıcaklığı ve basıncı yeterlidir. Elinizde çizim varsa forma ekleyebilirsiniz.'],
      ['Standart dışı ölçüde üretim yapıyor musunuz?', 'Evet. Teknik resminize veya elinizdeki numuneye göre özel ölçüde üretim yapıyoruz.'],
      ['PTFE ile Teflon aynı şey mi?', 'PTFE malzemenin adıdır (politetrafloroetilen). Teflon ise bu malzeme için yaygın bilinen bir ticari markadır.'],
      ['PTFE conta zamanla neden gevşeyebilir?', 'PTFE sürekli yük altında yavaşça şekil değiştirir; buna soğuk akma denir. Doğru kalınlık seçimi ve cıvataların uygun torkla sıkılması bu etkiyi azaltır.'],
      ['Çizimim yok, elimde eski conta var. Olur mu?', 'Olur. Ölçülerini ya da fotoğrafını gönderin, gerekirse numune üzerinden ölçü alırız.'],
    ],
  },
  en: {
    badge: 'Material Information',
    title: 'What can PTFE withstand, and what can it not?',
    intro: 'Pure PTFE withstands almost every chemical used in industry. There are a few exceptions.',
    media: 'Medium',
    result: 'Pure PTFE',
    ok: 'Suitable',
    no: 'Not suitable',
    rows: [
      ['Sulfuric, hydrochloric, nitric and hydrofluoric acid', true],
      ['Sodium and potassium hydroxide solutions', true],
      ['Acetone, toluene, alcohols and other solvents', true],
      ['Oils, fuels and hydraulic fluids', true],
      ['Water and steam (below 260°C)', true],
      ['Molten alkali metals (sodium, potassium)', false],
      ['Fluorine gas and chlorine trifluoride at high temperature', false],
    ] as [string, boolean][],
    note: 'General material information. Suitability depends on concentration, temperature and pressure; please share your operating conditions before choosing.',
    faqTitle: 'Frequently Asked Questions',
    faq: [
      ['What information do you need for a quote?', 'Size (DN, or inner/outer diameter and thickness), quantity, fluid, operating temperature and pressure. If you have a drawing, you can attach it to the form.'],
      ['Do you make non-standard sizes?', 'Yes. We produce custom sizes from your technical drawing or from a sample.'],
      ['Are PTFE and Teflon the same thing?', 'PTFE is the name of the material (polytetrafluoroethylene). Teflon is a well-known trademark for it.'],
      ['Why can a PTFE gasket loosen over time?', 'PTFE slowly deforms under constant load, which is called cold flow. Choosing the right thickness and tightening the bolts to the proper torque reduces the effect.'],
      ['I have no drawing, only an old gasket. Is that enough?', 'Yes. Send us its dimensions or a photo; if needed, we can measure the sample.'],
    ],
  },
}

export function PtfeInfo({ lang }: { lang: Lang }) {
  const c = content[lang]
  return (
    <section id="ptfe" className="border-t border-border py-20 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">{c.badge}</p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl">{c.title}</h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{c.intro}</p>
          <table className="mt-8 w-full text-left text-sm">
            <thead>
              <tr className="border-b-2 border-border">
                <th scope="col" className="py-3 pr-4 font-semibold">{c.media}</th>
                <th scope="col" className="w-32 py-3 font-semibold">{c.result}</th>
              </tr>
            </thead>
            <tbody>
              {c.rows.map(([name, ok]) => (
                <tr key={name} className="border-b border-border">
                  <td className="py-3 pr-4">{name}</td>
                  <td className={ok ? 'py-3 font-medium text-primary' : 'py-3 font-medium text-destructive'}>
                    <span className="flex items-center gap-1.5">
                      {ok ? <Check className="size-4 shrink-0" aria-hidden="true" /> : <X className="size-4 shrink-0" aria-hidden="true" />}
                      {ok ? c.ok : c.no}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{c.note}</p>
        </div>

        <div>
          <h2 className="text-2xl font-bold tracking-tight">{c.faqTitle}</h2>
          <div className="mt-6 border-t border-border">
            {c.faq.map(([q, a], i) => (
              <details key={q} open={i === 0} className="group border-b border-border">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 font-semibold [&::-webkit-details-marker]:hidden">
                  {q}
                  <span className="text-xl font-normal text-muted-foreground transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="pb-5 pr-8 text-sm leading-relaxed text-muted-foreground">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
