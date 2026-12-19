import fs from "node:fs";
import { randomUUID } from "node:crypto";
const files = [
  "/",
  ...fs
    .readdirSync("out", { recursive: true })
    .filter((f) => /\.(js|css|woff2?|wasm)$/.test(f) && f !== "sw.js")
    .map((f) => "/" + f),
];
fs.writeFileSync(
  "out/sw.js",
  `const key='pebble-${randomUUID()}',files=${JSON.stringify(files)}
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files)))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('pebble-')&&k!==key).map(k=>caches.delete(k)))))
self.onfetch=e=>{let u=new URL(e.request.url);if(u.origin===location.origin&&files.includes(u.pathname))e.respondWith(caches.open(key).then(c=>c.match(u.pathname)).then(r=>r||fetch(e.request)))}`,
);
