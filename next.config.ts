import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Volledig statische export: hostbaar op Vercel, GitHub Pages of elke
  // statische webserver, en lokaal te openen. Geen serverfuncties nodig.
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
