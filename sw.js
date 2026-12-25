
const prefix='500-scorer-'+self.registration.scope+'-'
const cacheName=prefix+'80c5f9dff3a077ff'
const files=["assets/index-CemnioNT.css","assets/index-CjSxR10d.js","icon-192.png","icon-512.png","index.html","manifest.webmanifest","mark.svg"]
const assets=new Set(files.map(f=>new URL(f,self.registration.scope).href))
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(files.map(f=>new Request(f,{cache:'reload'}))))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys()) if(k.startsWith(prefix)&&k!==cacheName) await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const req=e.request
 if(req.method!=='GET')return
 const url=new URL(req.url)
 url.search=''
 const key=url.href===self.registration.scope?new URL('index.html',url).href:url.href
 if(assets.has(key))e.respondWith(caches.open(cacheName).then(async c=>(await c.match(key))||fetch(req)))
})