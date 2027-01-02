// ECU TL web app PB31. The newest page always comes from the network; the stored copy
// is only for a phone without a signal. No map or ECU data is ever stored here.
const STORE='ecu-tl-PB31',FILES=['./','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(STORE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('ecu-tl-')&&n!==STORE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url),home=new URL('./',self.location).pathname;
 if(e.request.method!=='GET'||u.origin!==self.location.origin||u.pathname.startsWith(home+'pb20/'))return;
 const page=u.pathname===home||u.pathname===home+'index.html',key=page?home:u.pathname;
 if(!page&&!FILES.some(f=>new URL(f,self.location).pathname===key))return;
 e.respondWith((async()=>{
  const store=await caches.open(STORE);
  const fresh=fetch(page?new Request(home,{cache:'no-cache'}):e.request).then(r=>{if(r.ok)void store.put(key,r.clone());return r;});
  fresh.catch(()=>{});
  const old=await store.match(key);
  if(!old)return fresh;
  // a weak signal must not keep the rider waiting
  return Promise.race([fresh.then(r=>r.ok?r:old,()=>old),new Promise(r=>setTimeout(()=>r(old),6000))]);
 })());
});
