import type { NextConfig } from "next";

// On GitHub Pages the site lives under /<repo-name>, so the build sets
// NEXT_PUBLIC_BASE_PATH (see .github/workflows/deploy.yml). Locally it is empty.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
