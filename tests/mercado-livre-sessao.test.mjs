// Rode com: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  comandoPareceChromePlaywright,
  cookieSessaoMercadoLivre,
  flagsCookiePerfilMercadoLivre,
} from "../src/lib/mercado-livre-sessao.ts";

test("Login do Mercado Livre usa o mesmo cofre de cookie do Playwright", () => {
  assert.deepEqual(flagsCookiePerfilMercadoLivre("linux"), ["--password-store=basic", "--use-mock-keychain"]);
  assert.deepEqual(flagsCookiePerfilMercadoLivre("darwin"), ["--password-store=basic", "--use-mock-keychain"]);
  assert.deepEqual(flagsCookiePerfilMercadoLivre("win32"), []);
});

test("Sessao do Mercado Livre so vale com cookie ssid, sem ler o valor", () => {
  const pasta = fs.mkdtempSync(path.join(os.tmpdir(), "ml-sessao-"));
  const arquivo = path.join(pasta, "Cookies");
  const db = new DatabaseSync(arquivo);
  db.exec("CREATE TABLE cookies (name TEXT)");
  db.prepare("INSERT INTO cookies (name) VALUES (?)").run("_d2id");
  db.close();
  assert.equal(cookieSessaoMercadoLivre(arquivo), false);

  const db2 = new DatabaseSync(arquivo);
  db2.prepare("INSERT INTO cookies (name) VALUES (?)").run("ssid");
  db2.close();
  assert.equal(cookieSessaoMercadoLivre(arquivo), true);
  fs.rmSync(pasta, { recursive: true, force: true });
});

test("Chrome orfao do Playwright se distingue da janela de login pelo pipe", () => {
  assert.equal(
    comandoPareceChromePlaywright(
      "/opt/google/chrome/chrome --user-data-dir=/tmp/ml --remote-debugging-pipe about:blank"
    ),
    true
  );
  assert.equal(
    comandoPareceChromePlaywright(
      "/opt/google/chrome/chrome --user-data-dir=/tmp/ml --new-window https://www.mercadolivre.com.br/afiliados/linkbuilder"
    ),
    false
  );
});
