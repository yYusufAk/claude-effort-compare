#!/usr/bin/env node
// Artificial Analysis'in ücretsiz Data API'sinden Claude 5.5 ailesinin effort seçeneklerini çeker
// ve data/claude55.json ile data/claude55.js dosyalarını yazar.
// Fetches the Claude 5.5 effort variants from the Artificial Analysis free Data API.
//
// Anahtar / key: AA_API_KEY ortam değişkeni ya da repo kökündeki .env dosyası (AA_API_KEY=...).
// Kullanım / usage: node scripts/fetch-aa.mjs

import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ENDPOINT = "https://artificialanalysis.ai/api/v2/language/models/free";
const FAMILIES = [
  { prefix: "claude-opus-5-5", model: "Opus 5.5", id: "opus" },
  { prefix: "claude-sonnet-5-5", model: "Sonnet 5.5", id: "sonnet" },
  { prefix: "claude-haiku-5-5", model: "Haiku 5.5", id: "haiku" },
];
const EFFORTS = ["Low", "Medium", "High", "XHigh", "Max"];

async function apiKey() {
  if (process.env.AA_API_KEY) return process.env.AA_API_KEY.trim();
  try {
    const env = await readFile(path.join(ROOT, ".env"), "utf8");
    const line = env.split(/\r?\n/).find((l) => l.trim().startsWith("AA_API_KEY="));
    const value = line ? line.slice(line.indexOf("=") + 1).trim() : "";
    if (value) return value;
  } catch {
    // .env yok / no .env file
  }
  throw new Error("AA_API_KEY bulunamadı / not found: ortam değişkeni ya da .env dosyası gerekli.");
}

// "Claude Opus 5.5 (Max, Default Fallback)" -> "Max", "Claude Haiku 5.5 (Xhigh)" -> "XHigh"
function effortOf(name) {
  const m = /\(([^,)]+)/.exec(name ?? "");
  if (!m) return null;
  const e = m[1].trim().toLowerCase();
  return EFFORTS.find((x) => x.toLowerCase() === e) ?? null;
}

const pick = (...values) => values.find((v) => typeof v === "number" && Number.isFinite(v)) ?? null;

const key = await apiKey();
const models = [];
let version = null;
for (let page = 1; page <= 20; page++) {
  const res = await fetch(`${ENDPOINT}?page=${page}`, { headers: { "x-api-key": key } });
  if (!res.ok) throw new Error(`API ${res.status}: ${(await res.text()).slice(0, 200)}`);
  const body = await res.json();
  version ??= body.intelligence_index_version ?? null;
  models.push(...(body.data ?? []));
  if (!body.pagination?.has_more) break;
}

const rows = new Map();
for (const m of models) {
  const fam = FAMILIES.find((f) => m.slug === f.prefix || m.slug?.startsWith(f.prefix + "-"));
  const effort = fam && effortOf(m.name);
  if (!effort) continue;
  const key = `${fam.id}-${effort.toLowerCase()}`;
  if (rows.has(key)) continue;
  const cost = m.artificial_analysis_intelligence_index_cost ?? {};
  const p3 = m.performance_v3 ?? {};
  const p = m.performance ?? {};
  rows.set(key, {
    key,
    model: fam.model,
    effort,
    effort_rank: EFFORTS.indexOf(effort) + 1,
    intelligence: pick(m.evaluations?.artificial_analysis_intelligence_index),
    cost_total_usd: pick(cost.total_cost),
    cost_per_task_usd: pick(cost.cost_per_task?.total_cost),
    price_input_per_m: pick(m.pricing?.price_1m_input_tokens),
    price_output_per_m: pick(m.pricing?.price_1m_output_tokens),
    output_tokens_per_s: pick(p3.mean_output_tokens_per_second, p.median_output_tokens_per_second),
    first_answer_token_s: pick(p3.mean_time_to_first_answer_token_seconds, p.median_time_to_first_answer_token_seconds),
    aa_url: `https://artificialanalysis.ai/models/${m.slug}`,
  });
}

const order = (r) => FAMILIES.findIndex((f) => f.model === r.model) * 10 + r.effort_rank;
const out = {
  source: "Artificial Analysis Data API, free tier (https://artificialanalysis.ai)",
  attribution: "Veri / Data: Artificial Analysis — https://artificialanalysis.ai",
  intelligence_index_version: version,
  fetched_at: new Date().toISOString(),
  rows: [...rows.values()].sort((a, b) => order(a) - order(b)),
};

if (out.rows.length !== FAMILIES.length * EFFORTS.length) {
  console.warn(`Uyarı / warning: ${out.rows.length} satır bulundu, ${FAMILIES.length * EFFORTS.length} bekleniyordu.`);
}

await mkdir(path.join(ROOT, "data"), { recursive: true });
// Rakamlar değişmediyse dosyalara dokunma (gereksiz commit olmasın) / leave files alone when nothing changed
try {
  const prev = JSON.parse(await readFile(path.join(ROOT, "data", "claude55.json"), "utf8"));
  if (JSON.stringify(prev.rows) === JSON.stringify(out.rows) && prev.intelligence_index_version === out.intelligence_index_version) {
    console.log("Değişiklik yok / no change");
    process.exit(0);
  }
} catch {
  // ilk çalıştırma / first run
}
const json = JSON.stringify(out, null, 2);
await writeFile(path.join(ROOT, "data", "claude55.json"), json + "\n");
await writeFile(path.join(ROOT, "data", "claude55.js"), `window.CLAUDE55 = ${json};\n`);
console.log(`${out.rows.length} satır / rows → data/claude55.json, data/claude55.js`);
