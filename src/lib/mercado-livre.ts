/**
 * Foto do produto do Mercado Livre pelo Chrome com o login do usuario (ideia do Vittor, Ofertaço).
 * O Mercado Livre manda robo para "verificacao de conta"; com a sessao logada a pagina do produto
 * abre normal. O perfil fica em dados/mercado-livre e so e usado depois do login em Contas de Afiliado.
 * Consultas em fila, uma a cada 5s, e pausa quando o ML responde 429.
 */
import { setTimeout as aguardar } from "node:timers/promises";
import { spawn, type ChildProcess } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { chromium, type BrowserContext, type Page, type Route } from "playwright-core";
import { localizarNavegador } from "./navegador-local";
import {
  arquivoCookiesMercadoLivre,
  comandoPareceChromePlaywright,
  cookieSessaoMercadoLivre,
  flagsCookiePerfilMercadoLivre,
  lerComandoDoProcesso,
  perfilChromeMercadoLivreEmUso,
  pidDoPerfilChromeMercadoLivre,
} from "./mercado-livre-sessao";
import { tituloParedeMercadoLivre, urlProdutoMercadoLivre } from "./vitrine-ml";

const LOGIN = "https://www.mercadolivre.com.br/afiliados/linkbuilder";
const perfil = path.resolve(process.env.PEGA_DADOS_DIR?.trim() || path.join(process.cwd(), "dados"), "mercado-livre");
const estado = globalThis as typeof globalThis & {
  pegaMercadoLivre?: BrowserContext;
  pegaMercadoLivrePagina?: Page;
  pegaMercadoLivreLogin?: ChildProcess;
  pegaMercadoLivreFila?: Promise<unknown>;
  pegaMercadoLivreAguardarAte?: number;
  pegaMercadoLivreUltimaConsulta?: number;
  pegaMercadoLivrePausas429?: number;
  pegaMercadoLivrePedeLogin?: boolean;
};

function naFila<T>(fazer: () => Promise<T>): Promise<T> {
  const anterior = estado.pegaMercadoLivreFila || Promise.resolve();
  const vez = anterior.then(fazer);
  estado.pegaMercadoLivreFila = vez.catch(() => {});
  return vez;
}

function temLogin(): boolean {
  const arquivo = arquivoCookiesMercadoLivre(perfil);
  return Boolean(arquivo && cookieSessaoMercadoLivre(arquivo));
}

function loginAberto(): boolean {
  return Boolean(estado.pegaMercadoLivreLogin) || (perfilChromeMercadoLivreEmUso(perfil) && !estado.pegaMercadoLivre);
}

/**
 * Next reiniciado deixa o Chrome do Playwright vivo no perfil. Sem o contexto, a proxima
 * abertura cai em "sessao existente" e a foto para. A janela de login nao e encerrada.
 */
async function recuperarChromeOrfao() {
  if (estado.pegaMercadoLivre || estado.pegaMercadoLivreLogin) return;
  const pid = pidDoPerfilChromeMercadoLivre(perfil);
  if (!pid) return;
  if (!comandoPareceChromePlaywright(lerComandoDoProcesso(pid))) return;
  try {
    process.kill(pid, "SIGTERM");
  } catch {
    return;
  }
  for (let i = 0; i < 20; i++) {
    if (!perfilChromeMercadoLivreEmUso(perfil)) return;
    await aguardar(100);
  }
}

export function lerEstadoMercadoLivre() {
  if (loginAberto()) return { estado: "aguardando" as const };
  if (!temLogin()) return { estado: "sem_login" as const };
  if (estado.pegaMercadoLivrePedeLogin) return { estado: "verificacao" as const };
  const ate = estado.pegaMercadoLivreAguardarAte || 0;
  return ate > Date.now()
    ? { estado: "pausado" as const, ate: new Date(ate).toISOString() }
    : { estado: "pronto" as const };
}

function consultaLiberada(): boolean {
  const atual = lerEstadoMercadoLivre().estado;
  return atual === "pronto" || atual === "verificacao";
}

async function liberarConsulta() {
  if (!consultaLiberada() || loginAberto()) return false;
  const espera = 5_000 - (Date.now() - (estado.pegaMercadoLivreUltimaConsulta || 0));
  if (espera > 0) await aguardar(espera);
  if (!consultaLiberada() || loginAberto()) return false;
  estado.pegaMercadoLivreUltimaConsulta = Date.now();
  return true;
}

export function esperaMercadoLivre429(retryAfter: string | null, tentativa: number, agora = Date.now()) {
  const segundos = retryAfter?.trim() || "";
  const indicada = /^\d+$/.test(segundos) ? Number(segundos) * 1_000 : Date.parse(segundos) - agora;
  return Math.max(Number.isFinite(indicada) ? indicada : 0, Math.min(15 * 60_000, 60_000 * 2 ** tentativa));
}

function pausar(retryAfter: string | null) {
  const tentativa = estado.pegaMercadoLivrePausas429 || 0;
  estado.pegaMercadoLivrePausas429 = Math.min(tentativa + 1, 4);
  estado.pegaMercadoLivreAguardarAte = Date.now() + esperaMercadoLivre429(retryAfter, tentativa);
}

async function pagina(): Promise<Page> {
  if (!estado.pegaMercadoLivre) {
    if (perfilChromeMercadoLivreEmUso(perfil)) {
      throw new Error("Perfil do Chrome do Mercado Livre ainda em uso.");
    }
    const contexto = await chromium.launchPersistentContext(perfil, {
      executablePath: localizarNavegador(process.env.PEGA_ML_BROWSER),
      headless: process.env.PEGA_ML_HEADLESS === "1",
      chromiumSandbox: true,
      timeout: 15_000,
      args: ["--disable-blink-features=AutomationControlled", ...flagsCookiePerfilMercadoLivre()],
      ignoreDefaultArgs: ["--enable-automation"],
    });
    estado.pegaMercadoLivre = contexto;
    contexto.on("close", () => {
      if (estado.pegaMercadoLivre === contexto) delete estado.pegaMercadoLivre;
    });
  }
  const contexto = estado.pegaMercadoLivre;
  const anterior = estado.pegaMercadoLivrePagina;
  if (anterior && !anterior.isClosed() && anterior.context() === contexto) return anterior;
  const ativa = contexto.pages()[0] || (await contexto.newPage());
  estado.pegaMercadoLivrePagina = ativa;
  return ativa;
}

/** Abre o Chrome do pega no Mercado Livre para a pessoa fazer login (uma vez). */
export async function abrirLoginMercadoLivre() {
  return naFila(async () => {
    await recuperarChromeOrfao();
    if (loginAberto()) return "ja_aberto";
    const navegador = localizarNavegador(process.env.PEGA_ML_BROWSER);
    await estado.pegaMercadoLivre?.close();
    fs.mkdirSync(perfil, { recursive: true });
    const login = spawn(
      navegador,
      [
        `--user-data-dir=${perfil}`,
        "--no-first-run",
        "--no-default-browser-check",
        "--new-window",
        ...flagsCookiePerfilMercadoLivre(),
        LOGIN,
      ],
      {
        detached: true,
        stdio: "ignore",
      }
    );
    estado.pegaMercadoLivreLogin = login;
    const liberarPerfil = () => {
      if (estado.pegaMercadoLivreLogin === login) delete estado.pegaMercadoLivreLogin;
    };
    login.once("exit", liberarPerfil);
    login.once("error", liberarPerfil);
    await new Promise<void>((resolve, reject) => {
      login.once("spawn", resolve);
      login.once("error", reject);
    });
    login.unref();
    estado.pegaMercadoLivrePedeLogin = false;
    return "aberto";
  });
}

function limparTituloPagina(valor: string): string {
  const titulo = valor.replace(/\s*[|–—-]\s*Mercado Livre.*$/i, "").trim();
  return tituloParedeMercadoLivre(titulo) ? "" : titulo.slice(0, 140);
}

/** Pagina do produto no Chrome logado. Foto vazia se nao tiver login ou a pagina nao abrir. */
export async function lerProdutoMercadoLivre(url: string): Promise<{ foto: string; titulo: string }> {
  const vazio = { foto: "", titulo: "" };
  const produto = urlProdutoMercadoLivre(url);
  if (!produto || !temLogin()) return vazio;
  return naFila(async () => {
    await recuperarChromeOrfao();
    if (!(await liberarConsulta())) return vazio;
    // So deixa a aba falar com o proprio Mercado Livre e so navegar para pagina de produto
    const filtrar = async (rota: Route) => {
      const pedido = rota.request();
      const u = new URL(pedido.url());
      if (u.protocol !== "https:" || !/(^|\.)(mercadolivre\.com\.br|mlstatic\.com)$/i.test(u.hostname)) {
        await rota.abort();
        return;
      }
      if (pedido.isNavigationRequest() && !urlProdutoMercadoLivre(u.href)) {
        const desafio =
          /\/captcha\//i.test(u.pathname) ||
          /^\/login(?:\/|$)/i.test(u.pathname) ||
          /account-verification/i.test(u.pathname);
        if (!desafio) {
          await rota.abort();
          return;
        }
      }
      await rota.continue();
    };
    let aba: Page | undefined;
    try {
      aba = await pagina();
      await aba.route("**/*", filtrar);
      const resposta = await aba.goto(produto, { waitUntil: "domcontentloaded", timeout: 15_000 });
      if (resposta?.status() === 429) {
        pausar(await resposta.headerValue("retry-after"));
        return vazio;
      }
      if (resposta?.status() === 401 || resposta?.status() === 403 || /\/captcha\//i.test(aba.url())) {
        estado.pegaMercadoLivrePedeLogin = true;
        return vazio;
      }
      if (!resposta?.ok() || !urlProdutoMercadoLivre(aba.url())) return vazio;
      estado.pegaMercadoLivrePedeLogin = false;
      estado.pegaMercadoLivrePausas429 = 0;
      const lido = await aba.evaluate(() => {
        const foto =
          document.querySelector<HTMLMetaElement>('meta[property="og:image:secure_url"], meta[property="og:image"]')?.content ||
          document.querySelector<HTMLImageElement>("img.ui-pdp-gallery__figure__image")?.currentSrc ||
          document.querySelector<HTMLImageElement>("img.ui-pdp-gallery__figure__image")?.src ||
          "";
        const titulo =
          document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.content || document.title || "";
        return { foto, titulo };
      });
      const foto = /^https:\/\/[a-z0-9.-]*mlstatic\.com\//i.test(lido.foto) ? lido.foto : "";
      return { foto, titulo: limparTituloPagina(lido.titulo) };
    } catch {
      return vazio;
    } finally {
      await aba?.unroute("**/*", filtrar).catch(() => {});
    }
  });
}

/** Foto do produto lida na pagina aberta no Chrome logado. "" se nao tiver login ou nao der. */
export async function extrairFotoProdutoMercadoLivre(url: string): Promise<string> {
  return (await lerProdutoMercadoLivre(url)).foto;
}
