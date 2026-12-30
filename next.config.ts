import type { NextConfig } from "next";

const DADOS_GERENCIADOS = /[\\/]dados[\\/]/;
const IGNORAR_EXTRA =
  /(?:^|[\\/])(?:dados|servicos[\\/]whatsapp[\\/]\.sessao[^\\/]*)(?:[\\/]|$)/;

function ignoradosDoWatch(atual: unknown): RegExp {
  if (atual instanceof RegExp) {
    return new RegExp(`(?:${atual.source})|(?:${IGNORAR_EXTRA.source})`);
  }
  return /(?:^|[\\/])(?:\.(?:git|next)|node_modules|dados)(?:[\\/]|$)|(?:^|[\\/])servicos[\\/]whatsapp[\\/]\.sessao/;
}

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    unoptimized: true,
  },
  serverExternalPackages: ["node:sqlite", "playwright-core"],
  webpack: (config) => {
    config.watchOptions = {
      ...config.watchOptions,
      ignored: ignoradosDoWatch(config.watchOptions?.ignored),
    };
    const managed = [...(config.snapshot?.managedPaths ?? [])];
    managed.push(DADOS_GERENCIADOS);
    config.snapshot = {
      ...config.snapshot,
      managedPaths: managed,
    };
    return config;
  },
};

export default nextConfig;
