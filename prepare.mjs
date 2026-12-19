import fs from "node:fs";
fs.mkdirSync("public", { recursive: true });
for (const ext of ["js", "wasm"])
  fs.copyFileSync(
    "node_modules/sql.js/dist/sql-wasm-browser." + ext,
    "public/sql-wasm-browser." + ext,
  );

// Use the same Pebble illustration as the board. Build a static social card.
import sharp from "sharp";
const mark = fs.readFileSync("public/pebble.svg","utf8").replace("<svg ", '<svg x="736" y="91" width="408" height="408" ');
const card = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<rect width="1200" height="630" fill="#f6f6ff"/>
<circle cx="940" cy="295" r="220" fill="#e7e4ff"/>${mark}
<g font-family="sans-serif" fill="#282d4b">
<text x="78" y="170" font-size="36" fill="#5042a5" font-weight="bold">FREE AAC COMMUNICATION BOARD</text>
<text x="72" y="306" font-size="90" font-weight="bold">Pebble Says</text>
<text x="78" y="400" font-size="42">Your message. Your way.</text>
<text x="78" y="530" font-size="32" fill="#5042a5">pebblesays.xyz</text></g></svg>`;
await sharp(Buffer.from(card)).png().toFile("public/pebble-share.png");
