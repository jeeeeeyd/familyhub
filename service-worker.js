'use strict';
const CACHE='familyhub-shell-v2.0.1';const ASSETS=['./','./index.html','./styles.css','./app.js','./config.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('familyhub-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{let u=new URL(e.request.url),base=new URL(self.registration.scope);if(e.request.method!=='GET'||u.origin!==base.origin||!ASSETS.some(x=>new URL(x,base).href===u.href))return;e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>r.ok?r:Promise.reject(Error('HTTP'))).catch(()=>caches.match(e.request).then(r=>r||Response.error())));});
