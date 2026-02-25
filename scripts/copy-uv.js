/**
 * copy-uv.js
 * Copies Ultraviolet static files from node_modules into public/uv/
 * Runs automatically via postinstall hook.
 */

import { copyFileSync, mkdirSync, existsSync, readdirSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const uvSrc = join(root, "node_modules", "@titaniumnetwork-dev", "ultraviolet", "dist");
const uvDest = join(root, "public", "uv");

if (!existsSync(uvSrc)) {
  console.warn("[copy-uv] Ultraviolet not found in node_modules — skipping.");
  console.warn("[copy-uv] Run: npm install");
  process.exit(0);
}

mkdirSync(uvDest, { recursive: true });

const files = readdirSync(uvSrc);
let copied = 0;

for (const file of files) {
  const src  = join(uvSrc, file);
  const dest = join(uvDest, file);
  try {
    copyFileSync(src, dest);
    copied++;
  } catch (e) {
    console.warn(`[copy-uv] Could not copy ${file}:`, e.message);
  }
}

console.log(`[copy-uv] Copied ${copied} Ultraviolet files to public/uv/`);
