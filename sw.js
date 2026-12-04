/* Blammer Logbook offline cache. Bump VERSION when you upload new app files. */
var VERSION='blammer-v1.12.2';
var ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192-v2.png','./icon-512-v2.png','./apple-touch-icon-v2.png','./icon-512-maskable-v2.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(VERSION).then(function(c){return c.addAll(ASSETS)}));self.skipWaiting();});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==VERSION}).map(function(k){return caches.delete(k)}))}));self.clients.claim();});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(hit){
    var net=fetch(e.request).then(function(res){
      if(res&&(res.ok||res.type==='opaque')){var cp=res.clone();caches.open(VERSION).then(function(c){c.put(e.request,cp)});}
      return res;
    }).catch(function(){return hit||(e.request.mode==='navigate'?caches.match('./index.html'):undefined)});
    return hit||net;
  }));
});
