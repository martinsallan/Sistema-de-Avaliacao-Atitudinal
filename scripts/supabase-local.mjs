import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdtempSync,
  renameSync,
  rmdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parseEnv } from "node:util";
import { format, resolveConfig } from "prettier";

const root = fileURLToPath(new URL("../", import.meta.url));
const require = createRequire(import.meta.url);

function cliErrorMessage(stdout) {
  try {
    const message = JSON.parse(stdout).error?.message;
    return typeof message === "string" ? message : undefined;
  } catch {
    return undefined;
  }
}

function supabase(args, { capture = false } = {}) {
  const cli = require.resolve("supabase/dist/supabase.js");
  const result = spawnSync(process.execPath, [cli, ...args], {
    cwd: root,
    encoding: "utf8",
    stdio: ["inherit", capture ? "pipe" : "inherit", "inherit"],
    maxBuffer: 16 * 1024 * 1024,
  });

  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(
      cliErrorMessage(result.stdout) ??
        `supabase ${args.slice(0, 2).join(" ")} falhou (${result.signal ?? result.status}).`,
    );
  }

  return result.stdout;
}

function permitirCrudLocal() {
  supabase([
    "db",
    "query",
    "--local",
    "grant insert, update, delete on table public.students to anon;",
  ]);
}

function iniciarBancoLocal() {
  console.log(
    "Iniciando o Supabase local. O primeiro uso pode baixar imagens do Docker.",
  );
  supabase(["start", "--output-format", "json"], { capture: true });
  permitirCrudLocal();
}

function obterAmbienteLocal() {
  const status = supabase(["status", "-o", "env"], { capture: true });
  const { API_URL: url, PUBLISHABLE_KEY: key } = parseEnv(status);

  if (!url || !key?.startsWith("sb_publishable_")) {
    throw new Error(
      "A CLI não informou a URL e a chave publicável do Supabase local.",
    );
  }

  return {
    NEXT_PUBLIC_SUPABASE_URL: url,
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: key,
  };
}

function setup() {
  iniciarBancoLocal();

  const envPath = join(root, ".env.local");
  if (existsSync(envPath)) {
    console.log(
      ".env.local já existe e foi preservado. Confira se ele aponta para o banco desejado.",
    );
    return;
  }

  const ambiente = obterAmbienteLocal();

  try {
    writeFileSync(
      envPath,
      Object.entries(ambiente)
        .map(([chave, valor]) => `${chave}=${valor}\n`)
        .join(""),
      { flag: "wx" },
    );
  } catch (error) {
    if (error.code !== "EEXIST") throw error;
    console.log(".env.local já existe e foi preservado.");
    return;
  }

  console.log(".env.local criado. Execute npm run dev para abrir a aplicação.");
}

function executarAplicacaoLocal() {
  iniciarBancoLocal();
  const next = require.resolve("next/dist/bin/next");
  const resultado = spawnSync(
    process.execPath,
    [
      next,
      "dev",
      "--turbopack",
      "--hostname",
      "127.0.0.1",
      ...process.argv.slice(3),
    ],
    {
      cwd: root,
      stdio: "inherit",
      env: { ...process.env, ...obterAmbienteLocal() },
    },
  );
  if (resultado.error) throw resultado.error;
  process.exitCode = resultado.status ?? 1;
}

async function generateTypes() {
  const output = supabase(
    ["gen", "types", "typescript", "--local", "--schema", "public"],
    { capture: true },
  );
  if (!/^export type Database\s*=/m.test(output)) {
    throw new Error(
      "A CLI não retornou os tipos esperados. O arquivo atual foi preservado.",
    );
  }

  const target = join(root, "src", "types", "database.types.ts");
  const options = await resolveConfig(target);
  const formatted = await format(output, { ...options, filepath: target });
  const temporaryDirectory = mkdtempSync(join(dirname(target), ".types-"));
  const temporaryFile = join(temporaryDirectory, "database.types.ts");

  try {
    writeFileSync(temporaryFile, formatted);
    renameSync(temporaryFile, target);
  } finally {
    rmSync(temporaryFile, { force: true });
    rmdirSync(temporaryDirectory);
  }

  console.log("Tipos atualizados em src/types/database.types.ts.");
}

try {
  switch (process.argv[2]) {
    case "setup":
      setup();
      break;
    case "dev":
      executarAplicacaoLocal();
      break;
    case "reset":
      supabase(["db", "reset", "--local"]);
      permitirCrudLocal();
      break;
    case "types":
      await generateTypes();
      break;
    default:
      throw new Error(
        "Use npm run dev:local, npm run setup:local, npm run db:reset ou npm run types.",
      );
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
