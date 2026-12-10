import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Páginas estáticas do @ojuliodomkt: as exigidas pela Meta e as dos materiais dos posts.
  async rewrites() {
    return ["privacidade", "exclusao-de-dados", "termos", "ata", "empresa", "critico", "contexto", "resposta", "fraqueza", "pauta", "resumo", "pronto", "triagem", "calendario", "humano", "delegar", "criterio", "revisao", "planilha", "followup", "vantagem", "vaga", "palpite", "prazo", "permissao", "comunicado", "raciocinio", "audio", "pix", "clareza", "mentor", "assistente", "muse", "confianca", "emprego", "natal", "cripto", "rotulo", "ataque", "cinco", "claude"].map((pagina) => ({
      source: `/ojuliodomkt/${pagina}`,
      destination: `/ojuliodomkt/${pagina}/index.html`,
    }));
  },
};

export default nextConfig;
