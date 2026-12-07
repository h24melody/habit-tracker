// バージョン更新時は CACHE の番号を変更する。
const PREFIX='habit-tracker-'+self.registration.scope+'-';
const CACHE=PREFIX+'v3';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png','./sw.js'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const req=event.request;const url=new URL(req.url);
  if(req.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(self.registration.scope))return;
  if(req.mode==='navigate'){event.respondWith(fetch(req).then(r=>{if(!r.ok)throw Error('network');return r;}).catch(()=>caches.match('./index.html')));return;}
  if(FILES.some(f=>new URL(f,self.registration.scope).href===url.href)){event.respondWith(fetch(req).catch(()=>caches.match(req)));}
});
