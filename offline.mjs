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
        f === "handbook.html" || f === "about.html",
    )
    .map((f) => "/" + f),
];
const hash = createHash("sha256").update("clean-routes-v1");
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
 const path=({'/index.html':'/','/handbook':'/handbook.html','/about':'/about.html'})[url.pathname] || url.pathname
 if(!files.includes(path))return
 e.respondWith((async()=>{
   let hit
   try { hit=await (await caches.open(version)).match(path) } catch {}
   if(!hit)return fetch(e.request)
   // The host redirects .html to clean URLs. Navigation with manual redirect
   // mode rejects redirected cache responses. Return the final HTML directly.
   if(hit.redirected && e.request.mode==='navigate'){
     const headers=new Headers(hit.headers)
     headers.delete('content-encoding')
     headers.delete('content-length')
     return new Response(hit.body,{status:hit.status,statusText:hit.statusText,headers})
   }
   return hit
 })())
}
`,
);
