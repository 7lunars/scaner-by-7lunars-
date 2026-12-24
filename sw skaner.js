const F=['./','index.html','manifest.json','icon.svg','https://cdnjs.cloudflare.com/ajax/libs/html5-qrcode/2.3.8/html5-qrcode.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open('v1').then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>{if(!F.some(f=>new URL(f,self.location).href===e.request.url))return;
e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
