/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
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
