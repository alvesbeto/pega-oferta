import { getDb, type Oferta } from "./db";
import { registrarPrecoHistorico } from "./db-v3";
import { fotoCombinaComUrlProduto, fotoOfertaValida, promocaoAindaValida } from "./fila-foto";
import { triarTodos } from "./grupos";
import { extrairFotoProdutoMercadoLivre } from "./mercado-livre";
import { ehPaginaComFotoDeProduto, extrairMetadadosUrl, metaVazia, type MetadadosProduto } from "./scraper-og";
import { fotoProdutoShopee } from "./shopee-api";
import { tituloParedeMercadoLivre } from "./vitrine-ml";

let rodando = false;

async function fotoDaLoja(url: string, meta: MetadadosProduto): Promise<string> {
  const metaFoto =
    fotoOfertaValida(meta.imagemUrl) &&
    fotoCombinaComUrlProduto(meta.imagemUrl, url) &&
    !tituloParedeMercadoLivre(meta.tituloPagina);
  if (metaFoto) return meta.imagemUrl.trim();
  const extra =
    (await extrairFotoProdutoMercadoLivre(url).catch(() => "")) ||
    (await fotoProdutoShopee(url).catch(() => ""));
  const escolhida = fotoOfertaValida(extra) ? extra.trim() : "";
  return escolhida && fotoCombinaComUrlProduto(escolhida, url) ? escolhida : "";
}

/** Ofertas ja gravadas com CDN de outra loja voltam pra fila de foto. */
function reconciliarFotosIncoerentes(): number {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT id, url_original, url_afiliado, imagem_url FROM ofertas
       WHERE exemplo = 0 AND length(imagem_url) > 0 AND status IN ('nova', 'aprovada', 'pendente_foto')
       ORDER BY criado_em DESC LIMIT 40`
    )
    .all() as Array<{ id: string; url_original: string; url_afiliado: string; imagem_url: string }>;
  const atualizar = db.prepare(
    `UPDATE ofertas SET imagem_url = '', status = 'pendente_foto' WHERE id = ? AND status IN ('nova', 'aprovada', 'pendente_foto')`
  );
  let corrigidas = 0;
  for (const o of rows) {
    const url = (o.url_original || o.url_afiliado || "").trim();
    if (!url || fotoCombinaComUrlProduto(o.imagem_url, url)) continue;
    atualizar.run(o.id);
    corrigidas++;
  }
  return corrigidas;
}

function descartar(id: string) {
  getDb().prepare("UPDATE ofertas SET status = 'descartada' WHERE id = ? AND status = 'pendente_foto'").run(id);
}

/**
 * Percorre ofertas sem foto: tenta de novo pelo caminho da loja, sincroniza o produto
 * e so ativa se a promocao ainda vale. Pagina que nao abre fica na fila.
 */
export async function atualizarFilaFotos(): Promise<{ tentadas: number; ativadas: number; descartadas: number }> {
  if (rodando) return { tentadas: 0, ativadas: 0, descartadas: 0 };
  rodando = true;
  try {
    const reparadas = reconciliarFotosIncoerentes();
    if (reparadas) console.log(`[fotos] ${reparadas} oferta(s) com foto de outra loja reenfileirada(s)`);
    const db = getDb();
    const pendentes = db
      .prepare(
        `SELECT * FROM ofertas WHERE exemplo = 0 AND status = 'pendente_foto' ORDER BY criado_em ASC LIMIT 12`
      )
      .all() as unknown as Oferta[];

    let ativadas = 0;
    let descartadas = 0;

    for (const o of pendentes) {
      const url = (o.url_original || o.url_afiliado || "").trim();
      const meta = url ? { ...(await extrairMetadadosUrl(url, true)) } : metaVazia();
      const imagem = url ? await fotoDaLoja(url, meta) : "";
      const fotoPelaLoja = Boolean(imagem) && !meta.abriu;
      const abriu = meta.abriu || fotoPelaLoja;
      const paginaProduto = meta.paginaProduto || fotoPelaLoja;

      if (!abriu) continue;

      if (!paginaProduto) {
        // Captcha ou parede da loja nao e produto sumido: a oferta original continua na fila.
        if (ehPaginaComFotoDeProduto(url)) continue;
        descartar(o.id);
        descartadas++;
        continue;
      }

      if (!imagem) continue;

      const precoLido = meta.precoAtual > 0 ? meta.precoAtual : 0;
      const precoAtual = precoLido > 0 ? precoLido : o.preco;
      const validade = promocaoAindaValida({
        paginaProduto: true,
        precoAtual,
        precoGravado: o.preco,
        cupom: o.cupom,
      });
      if (!validade.ok) {
        descartar(o.id);
        descartadas++;
        continue;
      }

      const precoNovo = precoLido > 0 ? precoLido : o.preco;
      const precoAntigoNovo = meta.precoAntigo > precoNovo ? meta.precoAntigo : o.preco_antigo;
      const desconto =
        precoAntigoNovo && precoNovo > 0 && precoAntigoNovo > precoNovo
          ? Math.round(((precoAntigoNovo - precoNovo) / precoAntigoNovo) * 100)
          : o.desconto_pct;
      const tituloNovo =
        meta.tituloPagina && !tituloParedeMercadoLivre(meta.tituloPagina) ? meta.tituloPagina.slice(0, 140) : o.titulo;

      db.prepare(
        `UPDATE ofertas
         SET imagem_url = ?, preco = ?, preco_antigo = ?, desconto_pct = ?, titulo = ?, status = 'nova'
         WHERE id = ? AND status = 'pendente_foto'`
      ).run(imagem, precoNovo, precoAntigoNovo, desconto, tituloNovo, o.id);

      if (precoNovo > 0) registrarPrecoHistorico(o.hash_dedup, precoNovo);
      ativadas++;
    }

    if (ativadas) triarTodos();
    return { tentadas: pendentes.length, ativadas, descartadas };
  } finally {
    rodando = false;
  }
}
