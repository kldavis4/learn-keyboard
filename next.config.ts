import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  // A stray lockfile in the home dir confuses Next's workspace-root inference.
  outputFileTracingRoot: __dirname,
}

export default nextConfig
