import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ['puppeteer', 'pdf-parse', 'mammoth', 'pdfjs-dist'],
  turbopack: {},
};

export default nextConfig;
