/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || '/api/v1',
  },
  typescript: {
    // Type errors don't block production build
    ignoreBuildErrors: true,
  },
}
module.exports = nextConfig
