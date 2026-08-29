/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The public site holds no personal data. Nothing here should ever start
  // sending screener answers to a server — see docs/03 and docs/05.
  headers: async () => [
    {
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Permissions-Policy', value: 'geolocation=(), microphone=(), camera=()' },
      ],
    },
  ],
};

export default nextConfig;
