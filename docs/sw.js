// Only handle files for this guide. Other projects on this origin have their own caches.
const prefix = 'kolejka-guide-';
const version = prefix + '53e33e639e339790';
const scope = self.registration.scope;
const files = ['index.html','manifest.webmanifest','apple-touch-icon.png','icon-32.png','icon-192.png','icon-512.png'];
const urls = files.map(file=>new URL(file,scope).href);
const guide = urls[0];

self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const cache = await caches.open(version);
    // Bypass old HTTP cache entries. Only replace the offline document once the
    // complete download matches this build and the other assets are available.
    const request = new URL(guide);
    request.searchParams.set('build',version);
    const refresh=new URL(self.location.href).searchParams.get('refresh');
    if(refresh)request.searchParams.set('refresh',refresh);
    const response = await fetch(request,{cache:'no-store',integrity:'sha256-PxlQ8d0K612otu/2VRB/vQZ2WmNY+EHNuNu5KebtKxg='});
    if(!response.ok)throw new Error('Guide download failed');
    await cache.addAll(urls.slice(1).map(url=>new Request(url,{cache:'reload'})));
    await cache.put(guide,response);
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
  const legacy = event.data==='check-guide'||event.data==='check-saved-guide';
  if((!legacy&&event.data!=='check-bilingual-guide')||!event.ports[0])return;
  event.waitUntil((async()=>{
    const cache = await caches.open(version);
    let saved = await cache.match(guide,{ignoreVary:true});
    if(!saved){
      await cache.add(new Request(guide,{cache:'reload'}));
      saved = await cache.match(guide,{ignoreVary:true});
    }
    return !!saved?.ok;
  })().then(ok=>{
    event.ports[0].postMessage(ok);
    // Reload older, English-only documents once after activating the bilingual
    // cache. Preserve a direct link to the Polish edition.
    if(ok&&legacy&&event.source?.type==='window'){
      const url = new URL(event.source.url);
      if(url.searchParams.has('migrated'))return;
      const polish = url.searchParams.get('lang')==='pl';
      url.search = url.hash = '';
      if(url.href===scope||url.href===guide)return event.source.navigate(url.href+'?migrated'+(polish?'&lang=pl':'')).catch(()=>{});
    }
  },()=>event.ports[0].postMessage(false)));
});
