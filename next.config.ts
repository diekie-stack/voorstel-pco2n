import type { NextConfig } from "next";

// Op GitHub Pages draait een projectsite onder /<repo>/. De build in CI zet
// daarvoor BASE_PATH; lokaal en op Vercel blijft dit leeg (root).
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Volledig statische export: hostbaar op Vercel, GitHub Pages of elke
  // statische webserver, en lokaal te openen. Geen serverfuncties nodig.
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  basePath,
};

export default nextConfig;
