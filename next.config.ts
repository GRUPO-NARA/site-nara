import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Gera .next/standalone: um servidor Node mínimo, usado pela imagem Docker (ver Dockerfile).
  output: "standalone",
  // Não anuncia a versão do Next.js no cabeçalho X-Powered-By.
  poweredByHeader: false,
};

export default nextConfig;
