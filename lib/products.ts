import { paths, type Lang, type ProductGroup } from './site-data'

type ProductText = {
  slug: string
  title: string
  description: string
  intro: string
  tags: string[]
  specs: [string, string][]
  uses: string[]
  quoteInfo: string[]
}

export type Product = ProductText & { id: ProductGroup; image: string; href: string }

const source: { id: ProductGroup; image: string; tr: ProductText; en: ProductText }[] = [
  {
    id: 'flans',
    image: '/images/flans-contasi.webp',
    tr: {
      slug: 'ptfe-flans-contalari',
      title: 'PTFE Flanş Contaları',
      description: 'Asit ve buhar hatları için tam sızdırmazlık sağlayan PTFE flanş contaları.',
      intro:
        'Boru hatlarındaki flanş bağlantılarında kullanılan saf PTFE contalar. Kimyasallara karşı dayanımı sayesinde kauçuk contaların şiştiği ya da sertleştiği asit, baz ve çözücü hatlarında tercih edilir. Standart DN ölçülerinde veya çiziminize göre delikli ve deliksiz üretilir.',
      tags: ['Asit Hattı', 'Buhar Hattı'],
      specs: [
        ['Sıcaklık', '-200°C / +260°C'],
        ['Basınç', '≤ 100 bar'],
        ['Ölçü', 'DN10 – DN1200'],
        ['Kalınlık', '1 – 6 mm'],
      ],
      uses: ['Asit ve baz transfer hatları', 'Buhar ve sıcak su hatları', 'Kimyasal tank ve reaktör bağlantıları', 'Pompa ve vana flanşları'],
      quoteInfo: ['DN ölçüsü ve basınç sınıfı (PN) ya da iç/dış çap', 'Conta kalınlığı ve cıvata deliği bilgisi', 'Akışkan, çalışma sıcaklığı ve basıncı', 'Adet'],
    },
    en: {
      slug: 'ptfe-flange-gaskets',
      title: 'PTFE Flange Gaskets',
      description: 'PTFE flange gaskets providing full sealing for acid and steam lines.',
      intro:
        'Pure PTFE gaskets for flanged pipe connections. Their chemical resistance makes them a common choice for acid, alkali and solvent lines where rubber gaskets swell or harden. Made in standard DN sizes or to your drawing, with or without bolt holes.',
      tags: ['Acid Line', 'Steam Line'],
      specs: [
        ['Temperature', '-200°C / +260°C'],
        ['Pressure', '≤ 100 bar'],
        ['Dimensions', 'DN10 – DN1200'],
        ['Thickness', '1 – 6 mm'],
      ],
      uses: ['Acid and alkali transfer lines', 'Steam and hot water lines', 'Chemical tank and reactor connections', 'Pump and valve flanges'],
      quoteInfo: ['DN size and pressure class (PN), or inner/outer diameter', 'Gasket thickness and bolt hole details', 'Fluid, operating temperature and pressure', 'Quantity'],
    },
  },
  {
    id: 'burc',
    image: '/images/ptfe-burc.webp',
    tr: {
      slug: 'ptfe-burc-ve-ozel-parcalar',
      title: 'PTFE Burçlar ve Özel Parçalar',
      description: 'Müşteri teknik resmine göre özel talaşlı imalat ve burçlar.',
      intro:
        'PTFE çubuk ve borudan tornada işlenen burç, bilezik, flanşlı burç ve dişli parçalar. PTFE’nin düşük sürtünme katsayısı, yağlamanın zor olduğu yataklama noktalarında avantaj sağlar. Teknik resminize ya da numunenize göre çalışırız.',
      tags: ['Torna İmalatı', 'Teknik Resim'],
      specs: [
        ['Tolerans', '±0,1 mm'],
        ['Çap', 'Ø5 – Ø600 mm'],
      ],
      uses: ['Kaymalı yatak ve burçlar', 'Pompa ve vana iç parçaları', 'Elektriksel yalıtım parçaları', 'Makine yedek parçaları'],
      quoteInfo: ['Teknik resim (PDF, DWG, DXF, STEP) veya numune', 'İç çap, dış çap ve boy', 'Kritik ölçüler ve toleranslar', 'Adet'],
    },
    en: {
      slug: 'ptfe-bushings-custom-parts',
      title: 'PTFE Bushings & Custom Parts',
      description: 'Custom machining and bushings according to customer technical drawings.',
      intro:
        'Bushings, rings, flanged bushings and threaded parts turned from PTFE rod and tube. The low friction of PTFE is an advantage in bearing points that are hard to lubricate. We work from your drawing or a sample.',
      tags: ['Lathe Machining', 'Technical Drawing'],
      specs: [
        ['Tolerance', '±0.1 mm'],
        ['Diameter', 'Ø5 – Ø600 mm'],
      ],
      uses: ['Plain bearings and bushings', 'Internal parts for pumps and valves', 'Electrical insulation parts', 'Machine spare parts'],
      quoteInfo: ['Technical drawing (PDF, DWG, DXF, STEP) or a sample', 'Inner diameter, outer diameter and length', 'Critical dimensions and tolerances', 'Quantity'],
    },
  },
  {
    id: 'musluk',
    image: '/images/musluk-conta.webp',
    tr: {
      slug: 'musluk-ve-tesisat-contalari',
      title: 'Musluk ve Sıhhi Tesisat Contaları',
      description: 'Gıda ve içme suyu uygulamaları için hijyenik sızdırmazlık.',
      intro:
        'Musluk, vana ve rakor bağlantıları için küçük ölçülü PTFE contalar. Su emmez, sıcak suda sertleşip çatlamaz. Armatür ve tesisat üreticileri için seri adetlerde üretilir.',
      tags: ['Gıda', 'İçme Suyu'],
      specs: [
        ['Uygunluk', 'Gıda & içme suyu'],
        ['Sıcaklık', '-50°C / +200°C'],
        ['Ölçü', '1/4" – 2"'],
        ['Renk', 'Doğal beyaz'],
      ],
      uses: ['Musluk ve batarya bağlantıları', 'Küresel vana contaları', 'Rakor ve dişli bağlantılar', 'Su arıtma cihazları'],
      quoteInfo: ['Bağlantı ölçüsü (inç) veya iç/dış çap ve kalınlık', 'Varsa mevcut contanın fotoğrafı ya da numunesi', 'Çalışma sıcaklığı', 'Adet'],
    },
    en: {
      slug: 'valve-plumbing-gaskets',
      title: 'Valve & Plumbing Gaskets',
      description: 'Hygienic sealing for food and drinking water applications.',
      intro:
        'Small PTFE gaskets for tap, valve and union connections. They do not absorb water and do not harden or crack in hot water. Produced in series for fittings and plumbing manufacturers.',
      tags: ['Food', 'Drinking Water'],
      specs: [
        ['Suitable for', 'Food & drinking water'],
        ['Temperature', '-50°C / +200°C'],
        ['Dimensions', '1/4" – 2"'],
        ['Color', 'Natural white'],
      ],
      uses: ['Tap and mixer connections', 'Ball valve seals', 'Unions and threaded connections', 'Water treatment units'],
      quoteInfo: ['Connection size (inch), or inner/outer diameter and thickness', 'A photo or sample of the current gasket, if available', 'Operating temperature', 'Quantity'],
    },
  },
]

export function getProducts(lang: Lang): Product[] {
  return source.map((p) => ({ id: p.id, image: p.image, ...p[lang], href: `${paths[lang].products}/${p[lang].slug}` }))
}

export function findProduct(lang: Lang, slug: string) {
  return getProducts(lang).find((p) => p.slug === slug)
}
