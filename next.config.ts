import type { NextConfig } from "next";

// Vazio no GitHub Pages (raiz do domínio). Na VPS, a imagem é construída com /portfolio,
// porque o Caddy serve o portfólio em http://IP/portfolio/.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
