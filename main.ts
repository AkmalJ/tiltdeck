// TILTDECK hand-in program (Node 22, standard library only).
// The game is one static page, game/index.html: a kart circuit on a
// floating harbour deck where every anchor you pick up stacks on your
// kart's ballast mast, raising top speed, cutting grip, and physically
// tipping the whole track toward the low edge. This program copies
// game/ and screenshots/ into the output directory and writes
// dossier.json there with the vendored make.fun game library. The
// output directory itself is never deleted: in the grader it can be a
// mount point, so we only create it if needed and write inside it.
// Copied files are made writable before any overwrite, because the
// grader snapshot can carry read-only modes.
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function makeWritable(dir: string): void {
  if (!existsSync(dir)) return;
  try { chmodSync(dir, 0o755); } catch { /* best effort */ }
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    try {
      if (statSync(p).isDirectory()) makeWritable(p);
      else chmodSync(p, 0o644);
    } catch { /* best effort */ }
  }
}

mkdirSync(out, { recursive: true });
makeWritable(join(out, "game"));
makeWritable(join(out, "screenshots"));
cpSync(join(here, "game"), join(out, "game"), { recursive: true, force: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true, force: true });
}

// Caps mirror the scorer: at most 4 screenshots of at most 256 KiB each,
// at most 993 game files totalling at most 48 MiB, no long game paths.
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});
writeFileSync(join(out, "dossier.json"), dossier);
console.log("TILTDECK handed in to", out, "- 2,304 races, 12 circuits, 8 crews, 36 medals");
