/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  async redirects() {
    return [
      { source: '/destinations', destination: '/wellness/india', permanent: true },
      { source: '/destinations/:slug', destination: '/wellness/india', permanent: true },
      { source: '/tours', destination: '/wellness', permanent: true },
      { source: '/tours/:slug', destination: '/wellness', permanent: true },
      { source: '/group-departures', destination: '/wellness', permanent: true },
      { source: '/experiences', destination: '/wellness', permanent: true },
      { source: '/blog', destination: '/wellness', permanent: true },
      { source: '/blog/:slug', destination: '/wellness', permanent: true },
    ];
  },
};
export default nextConfig;
