import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const raiz = process.cwd();
const nextBin = path.join(raiz, "node_modules", "next", "dist", "bin", "next");

function pareceCacheWebpackQuebrado(texto) {
  return (
    texto.includes("WasmHash") ||
    texto.includes("_updateWithBuffer") ||
    (texto.includes("Cannot read properties of undefined") && texto.includes("reading 'length'"))
  );
}

function compilar() {
  return new Promise((resolve, reject) => {
    const proc = spawn(process.execPath, [nextBin, "build"], {
      cwd: raiz,
      stdio: ["inherit", "pipe", "pipe"],
      env: process.env,
    });
    let saida = "";
    proc.stdout.on("data", (chunk) => {
      process.stdout.write(chunk);
      saida += chunk;
    });
    proc.stderr.on("data", (chunk) => {
      process.stderr.write(chunk);
      saida += chunk;
    });
    proc.on("error", reject);
    proc.on("close", (code) => resolve({ code: code ?? 1, saida }));
  });
}

async function limparCacheNext() {
  await fs.promises.rm(path.join(raiz, ".next"), { recursive: true, force: true });
}

const primeira = await compilar();
if (primeira.code === 0) process.exit(0);
if (!pareceCacheWebpackQuebrado(primeira.saida)) process.exit(primeira.code);

console.error("[build] O cache do webpack quebrou na compilacao. Limpando .next e tentando de novo...");
await limparCacheNext();
const segunda = await compilar();
process.exit(segunda.code);
