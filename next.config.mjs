/** Fully static export: HTML/CSS/JS served from a CDN edge, no server needed. */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: { optimizePackageImports: ["lucide-react", "motion/react", "radix-ui"] },
};
export default nextConfig;
