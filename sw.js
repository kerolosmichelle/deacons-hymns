const SHELL='shell-v2',AC='hymns-audio-v1';
const FILES=['./','index.html','manifest.json','icon.svg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(SHELL).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==SHELL&&k!==AC).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 const f=u.pathname.split('/').pop();
 if(/^h_.*\.js$/.test(f)){e.respondWith(caches.open(AC).then(c=>c.match(f)).then(x=>x||fetch(r)));return}
 e.respondWith(caches.open(SHELL).then(c=>c.match(r,{ignoreSearch:true}).then(hit=>{const net=fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res});return hit||net.catch(()=>c.match('index.html'))})))});
