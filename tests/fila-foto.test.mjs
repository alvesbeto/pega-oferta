// Rode com: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  fotoCombinaComUrlProduto,
  fotoOfertaValida,
  promocaoAindaValida,
  statusInicialDaOferta,
} from "../src/lib/fila-foto.ts";

test("Foto precisa combinar com a loja do link", () => {
  const ml = "https://http2.mlstatic.com/D_NQ_NP_797354-MLA119744998702_112026-O.webp";
  assert.equal(
    fotoCombinaComUrlProduto(ml, "https://www.mercadolivre.com.br/p/MLB123-pista/p/MLB56479122"),
    true
  );
  assert.equal(fotoCombinaComUrlProduto(ml, "https://s.shopee.com.br/abc"), false);
  assert.equal(
    fotoCombinaComUrlProduto("https://down-br.img.susercontent.com/file/x", "https://s.shopee.com.br/abc"),
    true
  );
});

test("Foto da oferta so vale com https", () => {
  assert.equal(fotoOfertaValida("https://http2.mlstatic.com/foto.jpg"), true);
  assert.equal(fotoOfertaValida("http://http2.mlstatic.com/foto.jpg"), false);
  assert.equal(fotoOfertaValida(""), false);
  assert.equal(fotoOfertaValida(null), false);
});

test("Sem foto a oferta nasce pendente, com foto segue o status pedido", () => {
  assert.equal(statusInicialDaOferta("", "nova"), "pendente_foto");
  assert.equal(statusInicialDaOferta("https://cdn.example/a.jpg", "aprovada"), "aprovada");
});

test("Promocao vale se a pagina e do produto e o preco nao subiu", () => {
  assert.deepEqual(
    promocaoAindaValida({ paginaProduto: true, precoAtual: 99.9, precoGravado: 99.9 }),
    { ok: true }
  );
  assert.deepEqual(
    promocaoAindaValida({ paginaProduto: true, precoAtual: 89.9, precoGravado: 99.9 }),
    { ok: true }
  );
  assert.deepEqual(
    promocaoAindaValida({ paginaProduto: true, precoAtual: 109.9, precoGravado: 99.9 }),
    { ok: false, motivo: "Preço subiu" }
  );
  assert.deepEqual(
    promocaoAindaValida({ paginaProduto: false, precoAtual: 99.9, precoGravado: 99.9 }),
    { ok: false, motivo: "Página do produto sumiu" }
  );
  assert.deepEqual(
    promocaoAindaValida({ paginaProduto: true, precoAtual: 0, precoGravado: 0, cupom: "OFF10" }),
    { ok: true }
  );
  assert.deepEqual(
    promocaoAindaValida({ paginaProduto: true, precoAtual: 0, precoGravado: 50 }),
    { ok: false, motivo: "Sem preço" }
  );
});
