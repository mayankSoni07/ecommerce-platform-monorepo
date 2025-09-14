/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // appDir removed as it's deprecated in Next.js 14
  },
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['localhost', 'via.placeholder.com', 'images.unsplash.com'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  env: {
    CUSTOM_KEY: 'my-value',
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/:path*`,
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/dashboard',
        destination: '/profile',
        permanent: true,
      },
    ];
  },
  // Enable compression
  compress: true,
  // Generate sitemap
  generateBuildId: async () => {
    return 'ecommerce-build-' + Date.now();
  },
};

module.exports = nextConfig;
