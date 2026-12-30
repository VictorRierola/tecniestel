import type { NextConfig } from "next";

/** Demostración estática en GitHub Pages: sin servidor, así que sin envío de solicitudes. Ver scripts/demo.mjs */
const demo = process.env.NEXT_PUBLIC_DEMO === "true";

const nextConfig: NextConfig = {
  // Los archivos «.server.ts» son rutas que necesitan servidor y quedan fuera de la demostración
  pageExtensions: demo ? ["tsx", "ts"] : ["tsx", "ts", "server.ts"],
  ...(demo && { output: "export", basePath: "/tecniestel", trailingSlash: true }),
  images: {
    unoptimized: demo,
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
