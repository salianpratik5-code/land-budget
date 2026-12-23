// Keeps the app working offline. Bump VERSION when the app files change.
const VERSION='v13';
const SHELL=['./','index.html','lang.js?v=13','manifest.webmanifest','icons/icon-192.png?v=10','icons/icon-512.png?v=10','icons/apple-touch-icon.png?v=10'];
self.addEventListener('install',e=>{e.waitUntil(caches.open('shell-'+VERSION).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('shell-')&&k!=='shell-'+VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  // App page: network first so updates arrive, cache when offline.
  if(r.mode==='navigate'){e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{const c=res.clone();caches.open('shell-'+VERSION).then(x=>x.put('index.html',c));return res}).catch(()=>caches.match('index.html')));return}
  // Bill reader files and fonts: cache once, then use offline.
  if(u.pathname.includes('/vendor/')||u.host.includes('fonts.g')){e.respondWith(caches.open('static').then(c=>c.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}))));return}
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r)));
});
