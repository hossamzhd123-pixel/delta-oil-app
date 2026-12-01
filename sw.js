/* Delta Oil dashboard launcher service worker. Cache only the launcher page and icons.
   Never touches script.google.com, Google sign-in, any other origin, or any non-GET request. */
const CACHE='delta-final-dash-v1';
const PRE=['./','./manifest.json','./12-icon-192.png','./13-icon-512.png','./maskable-512.png','./11-favicon-32.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(PRE.map(u=>c.add(u)))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k.indexOf('delta-final-dash-')===0).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==self.location.origin)return;
  const p=u.pathname;
  if(/\/delta-oil-app\/(courier|stg-courier|stg-dash)\//.test(p))return;   /* other apps: not ours */
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp).catch(()=>{}));return res}).catch(()=>caches.match(r,{ignoreSearch:true})));
    return}
  if(/\.png$/.test(p)){
    e.respondWith(caches.match(r).then(m=>m||fetch(r)));
  }
});
