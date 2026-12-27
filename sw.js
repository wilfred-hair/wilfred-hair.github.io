const C='wilfred-v6';
oninstall=e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','app.js','manifest.webmanifest','icon-192.png','icon-512.png'])))};
onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('wilfred-')&&n!=C).map(n=>caches.delete(n)))).then(()=>clients.claim()));
onfetch=e=>{if(new URL(e.request.url).origin==location.origin)e.respondWith(fetch(e.request).catch(()=>caches.match(e.request,{ignoreSearch:true})))};
