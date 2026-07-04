import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Há um pnpm-lock.yaml solto em C:\Users\zelui que faz o Turbopack
  // inferir o workspace errado — fixamos a raiz no próprio projeto.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
