const SUPABASE_STORAGE =
  "https://cfzuypbljirmibmxpabi.supabase.co/storage/v1/object/public/rental-documents/pdfs"

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cfzuypbljirmibmxpabi.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  async rewrites() {
    return [
      { source: "/documents/Novella-38-Singles.pdf", destination: `${SUPABASE_STORAGE}/Novella-38-Singles.pdf` },
      { source: "/documents/Novella-41-Singles.pdf", destination: `${SUPABASE_STORAGE}/Novella-41-Singles.pdf` },
      { source: "/documents/Novella-50-Singles.pdf", destination: `${SUPABASE_STORAGE}/Novella-50-Singles.pdf` },
      { source: "/documents/Novella-Brochure.pdf", destination: `${SUPABASE_STORAGE}/Novella-Brochure.pdf` },
      { source: "/documents/Novella-Features-Sheet.pdf", destination: `${SUPABASE_STORAGE}/Novella-Features-Sheet%20(1).pdf` },
      { source: "/documents/Novella-Site-Plan.pdf", destination: `${SUPABASE_STORAGE}/Novella-Site-Plan.pdf` },
    ]
  },
}

export default nextConfig
