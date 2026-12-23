// Writes the static A2A App Studio page for apps.a2acards.com.
//
//   npm run export:studio -- <output-dir>
//
// The output dir gets studio/index.html, studio/studio.css, studio/studio.js,
// studio/images/* and studio.md, ready to copy into the apps site
// (stliu/indie-app-studio, Sites/apps/). a2acards.com itself only redirects
// /studio/ there and keeps the brief intake API at /api/studio-inquiry.

import fs from "node:fs";
import path from "node:path";
import { renderStudioMarkdown, renderStudioPage, STUDIO_ASSETS_DIR } from "./render-studio.mjs";

export function exportStudio(outDir) {
  const studioDir = path.join(outDir, "studio");
  fs.mkdirSync(studioDir, { recursive: true });
  fs.writeFileSync(path.join(studioDir, "index.html"), renderStudioPage(), "utf8");
  fs.writeFileSync(path.join(outDir, "studio.md"), renderStudioMarkdown(), "utf8");
  fs.cpSync(STUDIO_ASSETS_DIR, studioDir, { recursive: true });
}

if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename)) {
  const outDir = process.argv[2];
  if (!outDir) {
    console.error("Usage: npm run export:studio -- <output-dir>");
    process.exit(1);
  }
  exportStudio(path.resolve(outDir));
  console.log(`Exported the studio page to ${path.resolve(outDir)}`);
}
