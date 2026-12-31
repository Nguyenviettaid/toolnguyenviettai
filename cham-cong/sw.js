const key='toolnguyenviettai-cham-cong-v2',files=['./','./index.html','./manifest.webmanifest','./icon192.png','./icon512.png','./icon180.png'].map(path=>new URL(path,self.registration.scope).pathname)
self.addEventListener('install',event=>event.waitUntil(caches.open(key).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||u.origin!==self.location.origin||!files.includes(u.pathname))return
 e.respondWith((async()=>{const c=await caches.open(key);try{const r=await fetch(e.request);if(r.ok&&!r.redirected&&!u.search)await c.put(u.pathname,r.clone());return r}catch{return (await c.match(u.pathname))||Response.error()}})())
})