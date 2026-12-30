/** Foto da oferta vale para envio: URL https. */
export function fotoOfertaValida(url?: string | null): boolean {
  return /^https:\/\//i.test((url || "").trim());
}

function hostDoLink(urlStr: string): string {
  const t = (urlStr || "").trim();
  try {
    return new URL(/^https?:\/\//i.test(t) ? t : `https://${t}`).hostname.toLowerCase();
  } catch {
    return "";
  }
}

type LojaFoto = "mercadolivre" | "shopee" | "amazon" | "aliexpress" | "outra";

function lojaDoUrlProduto(url: string): LojaFoto {
  const host = hostDoLink(url);
  if (!host) return "outra";
  if (/(^|\.)(mercadoli[vb]re\.com\.br|meli\.la)$/.test(host) || host.endsWith(".mercadolivre.com.br")) return "mercadolivre";
  if (/(^|\.)(shopee\.com\.br|shope\.ee|shp\.ee|s\.shopee\.com\.br)$/.test(host)) return "shopee";
  if (/(^|\.)amazon(\.com(\.br)?)?$|(^|\.)(amzn\.[a-z.]+|a\.co)$|\.amazon\./.test(host)) return "amazon";
  if (/(^|\.)aliexpress\.[a-z.]+$/.test(host)) return "aliexpress";
  return "outra";
}

/**
 * CDN da foto precisa combinar com a loja do link (Shopee com foto do ML era o bug do META_VAZIA
 * mutavel entre requisicoes espelhadas em paralelo).
 */
export function fotoCombinaComUrlProduto(imagemUrl: string, urlProduto: string): boolean {
  const img = (imagemUrl || "").trim();
  const url = (urlProduto || "").trim();
  if (!fotoOfertaValida(img) || !url) return false;
  const hostImg = hostDoLink(img);
  const loja = lojaDoUrlProduto(url);
  switch (loja) {
    case "mercadolivre":
      return /(^|\.)mlstatic\.com$/i.test(hostImg);
    case "shopee":
      return /(shopee|susercontent)/i.test(hostImg);
    case "amazon":
      return /(media-amazon|images-amazon|ssl-images-amazon|amazonaws)/i.test(hostImg);
    case "aliexpress":
      return /(alicdn|aliexpress)/i.test(hostImg);
    case "outra":
      return true;
    default: {
      const nunca: never = loja;
      return Boolean(nunca);
    }
  }
}

/** Status na hora de gravar: sem foto https a oferta fica na fila de pendencias. */
export function statusInicialDaOferta(
  imagem: string | null | undefined,
  desejado: "nova" | "aprovada" = "nova"
): "nova" | "aprovada" | "pendente_foto" {
  return fotoOfertaValida(imagem) ? desejado : "pendente_foto";
}

/**
 * Depois de recuperar a foto: a promocao ainda vale?
 * Pagina que nem abriu nao entra aqui (a oferta continua pendente).
 */
export function promocaoAindaValida(entrada: {
  paginaProduto: boolean;
  precoAtual: number;
  precoGravado: number;
  cupom?: string | null;
}): { ok: true } | { ok: false; motivo: string } {
  if (!entrada.paginaProduto) return { ok: false, motivo: "Página do produto sumiu" };
  if (entrada.precoAtual > 0) {
    if (entrada.precoGravado > 0 && entrada.precoAtual > entrada.precoGravado) {
      return { ok: false, motivo: "Preço subiu" };
    }
    return { ok: true };
  }
  if ((entrada.cupom || "").trim()) return { ok: true };
  return { ok: false, motivo: "Sem preço" };
}
