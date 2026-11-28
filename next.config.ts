import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Páginas estáticas do app OJULIODOMKT (exigidas pela Meta).
  async rewrites() {
    return ["privacidade", "exclusao-de-dados", "termos"].map((pagina) => ({
      source: `/ojuliodomkt/${pagina}`,
      destination: `/ojuliodomkt/${pagina}/index.html`,
    }));
  },
};

export default nextConfig;
