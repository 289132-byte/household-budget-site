// Hearth & Ledger — hand-in program for the household budget site.
// The site itself is the static app/ folder beside this file: plain HTML,
// CSS and ES modules a browser opens directly, with no build step and no
// network requests. This program's only job is the hand-in: copy app/ and
// screenshots/ into the output directory and write dossier.json there with
// buildDossier from the vendored make.fun library, byte for byte as the
// scorer rebuilds it. Run it the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// MAKEFUN_OUTPUT_DIR stands in for /output outside the grader's container.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

// The caps below mirror the scorer's own: screenshots of at most
// 256 KiB each (this entry hands in five; the dossier format itself
// allows up to eight), at most 993 files and 16 MiB in app/, and the
// dossier text capped at 163,840 bytes. Passing them here means
// buildDossier refuses exactly what the gate would refuse, and
// nothing else.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 5, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
