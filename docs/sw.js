// Only handle files for this guide. Other projects on this origin have their own caches.
const prefix = 'kolejka-guide-';
const version = prefix + 'd4d26e17495bfffd';
const scope = self.registration.scope;
const files = ['index.html','manifest.webmanifest','apple-touch-icon.png','icon-32.png','icon-192.png','icon-512.png'];
const urls = files.map(file=>new URL(file,scope).href);
const guide = urls[0];

self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache = await caches.open(version);
    await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    await self.clients.claim();
    const old = (await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==version);
    await Promise.all(old.map(k=>caches.delete(k)));
  })());
});
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const url = new URL(event.request.url);
  url.search = '';
  url.hash = '';
  const key = url.href===scope?guide:url.href;
  if(!urls.includes(key))return;
  event.respondWith((async()=>{
    const cache = await caches.open(version);
    const saved = await cache.match(key,{ignoreVary:true});
    if(saved)return saved;
    const live = await fetch(key,{cache:'reload'});
    if(live.ok)await cache.put(key,live.clone()).catch(()=>{});
    return live;
  })());
});
// The entire guide (including artwork, type and animation code) lives in one document.
self.addEventListener('message',event=>{
  if(event.data!=='check-guide'||!event.ports[0])return;
  event.waitUntil((async()=>{
    const cache = await caches.open(version);
    let saved = await cache.match(guide,{ignoreVary:true});
    if(!saved){
      await cache.add(new Request(guide,{cache:'reload'}));
      saved = await cache.match(guide,{ignoreVary:true});
    }
    return !!saved?.ok;
  })().then(ok=>event.ports[0].postMessage(ok),()=>event.ports[0].postMessage(false)));
});
