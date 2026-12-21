/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compiler: {
    styledComponents: true
  },
  // Old v2 addresses
  async redirects() {
    return [
      { source: "/work", destination: "/", permanent: true },
      { source: "/contact", destination: "/", permanent: true },
      { source: "/project/minibev", destination: "/project/3d-foundation-models", permanent: true }
    ];
  }
}

module.exports = nextConfig
