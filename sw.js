const C='beat-maker-pro-v9';
const F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','bank-upright.json','bank-upright.bin','bank-bright.json','bank-bright.bin','licenses/bank-upright-cc0.txt','licenses/bank-upright-readme.txt','licenses/bank-bright-cc0.txt','licenses/bank-bright-readme.txt','licenses/guitar-fsbs-LICENSE.txt','licenses/guitar-fsbs-README.txt','licenses/bigrusty-LICENSE.txt','licenses/bigrusty-README.txt','licenses/clipabay-LICENSE.txt','licenses/clipabay-README.txt'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.allSettled(F.map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const put=n=>{if(n.ok){const c=n.clone();caches.open(C).then(x=>x.put(e.request,c))}return n};
 if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(put).catch(()=>caches.match('index.html')));return}
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(put)));
});
