import fs from "node:fs";
fs.mkdirSync("public", { recursive: true });
for (const ext of ["js", "wasm"])
  fs.copyFileSync(
    "node_modules/sql.js/dist/sql-wasm-browser." + ext,
    "public/sql-wasm-browser." + ext,
  );

import { original } from "./app/catalog.mjs";
import { labels } from "./app/board.mjs";
fs.writeFileSync(
  "public/basic.html",
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Pebble Says · Basic board</title><link rel="canonical" href="https://pebblesays.xyz/basic.html"><script defer src="/canonical.js"></script>
<style>body{max-width:60rem;margin:auto;padding:1rem;font:1.2rem system-ui;color:#181934}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(11rem,100%),1fr));gap:10px}div{border:2px solid;border-radius:1rem;padding:1rem;background:#eff3ff}span{display:block;margin-top:4px}a{color:#223584}</style>
<a href="/">← Pebble</a><h1>Point to a message · <span lang="id">Tunjuk pesan</span></h1>
<p>Default words only. No alerts or sound. <span lang="id">Kata bawaan saja. Tanpa panggilan atau suara.</span></p><main>${[...original.slice(0, 4), ...original.slice(52, 60), ...original.slice(4, 52), ...original.slice(60)].map((c) => "<div><b>" + c.label + '</b><span lang="id">' + labels[c.id] + "</span></div>").join("")}</main></html>`,
);
