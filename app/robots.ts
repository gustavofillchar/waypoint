import type { MetadataRoute } from "next";

// Roteiro pessoal: bloqueia todos os buscadores e crawlers de IA.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", disallow: "/" },
  };
}
