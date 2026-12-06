// main.ts — PEMBURU KOMET v3, @climaxku (Climaxcuy/space-comet-climaxku).
// Node 22, standard library only. Menyalin game/ dan screenshots/ dari repo
// ini ke MAKEFUN_OUTPUT_DIR (env, default /output) lalu menulis dossier.json
// dengan buildDossier dari vendor/makefun-game.ts (salinan kit, tidak diubah).
// Output dir TIDAK pernah dihapus utuh — hanya children-nya yang dibersihkan
// — supaya dua run menulis byte yang sama dan grader tidak kena EPERM.
// Jalankan: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import { DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Bersihkan hanya isi output dir — jangan pernah rmSync(out) itu sendiri.
mkdirSync(out, { recursive: true });
for (const entry of readdirSync(out)) {
  rmSync(join(out, entry), { recursive: true, force: true });
}

// game/ dan screenshots/ disalin apa adanya dari repo ini.
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Cap gate yang sama dengan yang dipakai scorer: teks dossier 160 KiB,
// maksimal 4 screenshot @ 256 KiB, game/ maksimal 993 entri / 48 MiB.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('main.ts: dossier.json ditulis ke ' + join(out, 'dossier.json'));
} catch (err) {
  if (err instanceof DossierError) {
    console.error('main.ts: buildDossier menolak entry ini: ' + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
