/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  env: { NEXT_PUBLIC_BASE_PATH: '/sib_gazons' },
  basePath: '/sib_gazons',
  assetPrefix: '/sib_gazons/',
  images: { unoptimized: true },
  async redirects() {
    return [{ source: '/baza-znaniy', destination: '/expert', permanent: true }];
  },
  async rewrites() {
    const api = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
    return [{ source: '/api-backend/:path*', destination: `${api}/:path*` }];
  },
};

module.exports = nextConfig;
