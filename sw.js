// Permite abrir la app sin conexión. Al cambiar cualquier archivo, sube el número de versión.
const V='gim-8',F=['./','index.html','app.js','pasos.js','escaner.js','alimentos.js','zxing.min.js','manifest.webmanifest','icono-disco-180.png','icono-disco-512.png','letra/outfit-latin-wght-normal.woff2',...'mancuerna disco kettlebell barra shaker manzana huevos futbol baloncesto tenis cronometro agua guantes muaythai pierna torso'.split(' ').map(n=>`img/${n}.webp`)];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x.startsWith('gim-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===location.origin)e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
