/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  devIndicators: false,
  agentRules: false,
  // keep resized photos cached instead of rebuilding them
  images: { minimumCacheTTL: 31536000 },
  // Pages that were merged into others keep working.
  async redirects() {
    return [
      { source: "/lab", destination: "/research#lab", permanent: false },
      { source: "/service", destination: "/about#service", permanent: false },
      { source: "/resources", destination: "/teaching#code", permanent: false },
    ];
  },
};
export default nextConfig;
