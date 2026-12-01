/* Delta Oil STAGING service worker. Cache only the launcher page and icons.
   Never touches script.google.com, Google sign-in, any other origin, or any non-GET request. */
const CACHE='delta-stg-stg-courier-v1';
const PRE=['./','./manifest.json','../12-icon-192.png','../13-icon-512.png','../5-maskable-512.png','../11-favicon-32.png','../12-icon-192.png','../13-icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(PRE.map(u=>c.add(u)))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k.indexOf('delta-stg-stg-courier-')===0).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==self.location.origin)return;   /* network, untouched */
  const p=u.pathname;
  if(/\/g\.html$/.test(p))return;                               /* courier login/app page: always network */
  if(r.mode==='navigate'){                                       /* launcher: network first, cached fallback offline */
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp,{}).catch(()=>{}));return res}).catch(()=>caches.match(r,{ignoreSearch:true})));
    return}
  if(/\.(png|json)$/.test(p)){                                  /* icons/manifest: cache first */
    e.respondWith(caches.match(r).then(m=>m||fetch(r)));
  }
});
