/** @type {import('next').NextConfig} */
const nextConfig = {
  // For static export (if needed for your hosting)
  // output: 'export',
  
  // API Proxy configuration for Java backend
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: process.env.NEXT_PUBLIC_API_URL 
          ? `${process.env.NEXT_PUBLIC_API_URL}/:path*`
          : 'http://localhost:8080/api/:path*',
      },
    ];
  },

  // CORS headers for API
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Credentials', value: 'true' },
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET,OPTIONS,PATCH,DELETE,POST,PUT' },
          { key: 'Access-Control-Allow-Headers', value: 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version, Authorization' },
        ],
      },
    ];
  },

  // Transpile workspace packages
  transpilePackages: ['@kingtut/ui', '@kingtut/api-client', '@kingtut/utils'],

  // Image optimization (disable for static export)
  images: {
    // unoptimized: true, // Uncomment for static export
    domains: ['localhost'],
  },
};

module.exports = nextConfig;
