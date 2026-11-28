// main.ts — build the submission bundle: copy app/ + screenshots/ into
// the output directory and write dossier.json via the kit's buildDossier.
// Node 22, stdlib only, deterministic: two runs produce byte-identical
// output (files are copied in sorted order, no timestamps anywhere).
// Caps below come from this competition's RULES (text 160 KiB, 4 shots
// at most 256 KiB each, app at most 993 files / 16 MiB).
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const root = new URL(".", import.meta.url).pathname;
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function copyTree(src, dst) {
  mkdirSync(dst, { recursive: true });
  const names = readdirSync(src).sort();
  for (const name of names) {
    const s = join(src, name);
    const d = join(dst, name);
    if (statSync(s).isDirectory()) copyTree(s, d);
    else cpSync(s, d);
  }
}

mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) rmSync(join(outDir, name), { recursive: true, force: true });
copyTree(join(root, "app"), join(outDir, "app"));
copyTree(join(root, "screenshots"), join(outDir, "screenshots"));

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
  app_path_max_bytes: 1000,
});
writeFileSync(join(outDir, "dossier.json"), dossier);
console.log("wrote " + outDir + "/dossier.json (" + dossier.length + " bytes)");
