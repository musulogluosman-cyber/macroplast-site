/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  experimental: {
    serverActions: {
      // Teklif formuna eklenen teknik çizim (en fazla 3 MB) için
      bodySizeLimit: '4mb',
    },
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.macroplast.com.tr' }],
        destination: 'https://macroplast.com.tr/:path*',
        permanent: true,
      },
      { source: '/urunler', destination: '/#urunler', permanent: false },
      { source: '/en/products', destination: '/en#urunler', permanent: false },
    ]
  },
}

export default nextConfig
