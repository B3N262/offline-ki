const CACHE="offline-ki-v3";
const SHELL=["./","./index.html","./manifest.webmanifest","./icon-180.png","./icon-512.png","https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.79/+esm","https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=="GET")return;
  if(u.origin!==location.origin&&u.hostname!=="cdn.jsdelivr.net"&&u.hostname!=="tessdata.projectnaptha.com")return;
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{
    if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));}
    return res;
  }).catch(()=>caches.match("./index.html"))));
});
