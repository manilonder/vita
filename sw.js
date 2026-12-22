/* Önce ağ, internet yoksa önbellek: güncellemeler hemen gelir, uygulama çevrimdışı da açılır. */
var AD='vita-v5';
var DOSYALAR=['./','index.html','style.css','program.js','app.js','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',function(e){ e.waitUntil(caches.open(AD).then(function(c){return c.addAll(DOSYALAR);}).then(function(){return self.skipWaiting();})); });
self.addEventListener('activate',function(e){ e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x.indexOf('vita-')===0&&x!==AD;}).map(function(x){return caches.delete(x);}));}).then(function(){return self.clients.claim();})); });
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin) return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(function(r){
    if(r.ok){ var k=r.clone(); e.waitUntil(caches.open(AD).then(function(c){return c.put(e.request,k);})); }
    return r;
  }).catch(function(){ return caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||Response.error();}); }));
});
