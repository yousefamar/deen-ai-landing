// Generate .eleventyignore dynamically so every non-en locale OUTPUT dir is
// excluded (otherwise Eleventy re-reads the generated <code>/index.html as a
// template and emits junk). Scales to any number of locales in _data/locales.json.
import { writeFileSync, readFileSync } from "fs";

const locales = JSON.parse(readFileSync(new URL("./_data/locales.json", import.meta.url)));
const lines = [
  "index.html",
  "node_modules",
  "vendor",
  "privacy",
  "acquire",
  "og",
  "CLAUDE.md",
  "google5d12be4284edb85f.html", // Search Console ownership file: served as-is, never delete (AL ^odd-ibis, 7 Dec 2026)
  ...locales.filter((c) => c !== "en"), // generated locale output dirs
];
writeFileSync(".eleventyignore", lines.join("\n") + "\n");
