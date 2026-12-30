import { execFileSync } from "node:child_process";
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";

/**
 * Playwright abre o Chrome com `--password-store=basic` e `--use-mock-keychain`.
 * Sem os mesmos flags, o login grava cookie v11 (chaveiro do sistema) e o
 * Playwright nao consegue ler: a sessao some na primeira consulta de foto.
 */
export function flagsCookiePerfilMercadoLivre(plataforma = process.platform): string[] {
  if (plataforma === "win32") return [];
  return ["--password-store=basic", "--use-mock-keychain"];
}

export function arquivoCookiesMercadoLivre(pasta: string): string | undefined {
  return [
    path.join(pasta, "Default", "Network", "Cookies"),
    path.join(pasta, "Default", "Cookies"),
  ].find((arquivo) => fs.existsSync(arquivo));
}

/** Nome do cookie de sessao; o valor nao e lido. */
export function cookieSessaoMercadoLivre(arquivo: string): boolean {
  try {
    const db = new DatabaseSync(arquivo, { readOnly: true });
    try {
      const linha = db.prepare("SELECT 1 AS ok FROM cookies WHERE name = 'ssid' LIMIT 1").get() as
        | { ok: number }
        | undefined;
      return Boolean(linha);
    } finally {
      db.close();
    }
  } catch {
    return false;
  }
}

export function pidDoPerfilChromeMercadoLivre(pasta: string): number | undefined {
  const trava = path.join(pasta, "SingletonLock");
  try {
    const alvo = fs.readlinkSync(trava);
    const pid = Number(alvo.split("-").pop());
    if (!Number.isInteger(pid) || pid <= 0) return;
    try {
      process.kill(pid, 0);
      return pid;
    } catch {
      return;
    }
  } catch {
    return;
  }
}

export function perfilChromeMercadoLivreEmUso(pasta: string): boolean {
  const trava = path.join(pasta, "SingletonLock");
  try {
    const alvo = fs.readlinkSync(trava);
    const pid = Number(alvo.split("-").pop());
    if (!Number.isInteger(pid) || pid <= 0) return true;
    try {
      process.kill(pid, 0);
      return true;
    } catch {
      return false;
    }
  } catch {
    try {
      fs.lstatSync(trava);
      return true;
    } catch {
      return false;
    }
  }
}

/** Playwright sobe o Chrome com pipe de depuracao; a janela de login nao usa esse flag. */
export function comandoPareceChromePlaywright(comando: string): boolean {
  return /--remote-debugging-pipe\b/.test(comando);
}

export function lerComandoDoProcesso(pid: number, plataforma = process.platform): string {
  try {
    if (plataforma === "linux") {
      return fs.readFileSync(`/proc/${pid}/cmdline`, "utf8").replace(/\0/g, " ");
    }
    if (plataforma === "darwin") {
      return execFileSync("ps", ["-p", String(pid), "-o", "command="], { encoding: "utf8" });
    }
  } catch {
    return "";
  }
  return "";
}
