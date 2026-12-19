import fs from "node:fs";
import { createHash } from "node:crypto";
const files = [
  "/",
  ...fs
    .readdirSync("out", { recursive: true })
    .filter(
      (f) =>
        (/\.(js|css|woff2?|wasm|txt|webmanifest|svg)$/.test(f) &&
          f !== "sw.js") ||
        f === "basic.html" || f === "handbook.html",
    )
    .map((f) => "/" + f),
];
const hash = createHash("sha256");
for (const f of files)
  hash
    .update(f)
    .update(fs.readFileSync("out" + (f === "/" ? "/index.html" : f)));
fs.writeFileSync(
  "out/sw.js",
  `
const version='pebble-${hash.digest("hex").slice(0, 20)}',files=${JSON.stringify(files)}
self.oninstall=e=>e.waitUntil(caches.open(version).then(cache=>cache.addAll(files.map(f=>new Request(f,{cache:'reload'})))))
self.onactivate=e=>e.waitUntil(caches.keys().then(names=>Promise.all(names.filter(k=>k.startsWith('pebble-')&&k!==version).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{
 const url=new URL(e.request.url)
 if(e.request.method!=='GET'||url.origin!==location.origin)return
 const path=url.pathname==='/index.html'?'/':url.pathname
 if(files.includes(path)) e.respondWith(caches.open(version).then(async cache=>await cache.match(path)||fetch(e.request)))
}
`,
);
