import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // La pastille de développement recouvrait le bouton « chapitre précédent ».
  devIndicators: false,
  images: {
    localPatterns: [{ pathname: "/assets/**" }],
    formats: ["image/webp"],
    minimumCacheTTL: 2678400,
  },
  // Cadeau personnel : les moteurs de recherche ne doivent rien indexer,
  // y compris les vidéos et les photos.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }],
      },
    ];
  },
};

export default nextConfig;
