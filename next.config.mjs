/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Single-page site: old section URLs jump to the matching section on the home page.
  async redirects() {
    return ['about', 'portfolio', 'skills', 'contact'].map((section) => ({
      source: `/${section}`,
      destination: `/#${section}`,
      permanent: true,
    }))
  },
}

export default nextConfig
