/* App khách iPair: có mạng thì luôn lấy bản mới, không có mạng thì mở bản đã lưu.
   Chỉ giữ trang app và phông chữ; file firmware và danh sách bản mới không bao giờ lấy từ bộ nhớ đệm. */
const CACHE='ipair-app-1', CORE=['./','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',e=>{ self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE))); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ipair-app-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())); });
const save=(key,r)=>{ if(r.ok||r.type==='opaque'){ const c=r.clone(); caches.open(CACHE).then(x=>x.put(key,c)).catch(()=>{}); } return r; };
self.addEventListener('fetch',e=>{ const q=e.request, u=new URL(q.url); if(q.method!=='GET') return;
  if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){ e.respondWith(caches.match(q).then(r=>r||fetch(q).then(x=>save(q,x)))); return; }
  if(!u.href.startsWith(self.registration.scope)) return;
  const key=q.mode==='navigate'?self.registration.scope:q;
  e.respondWith((async()=>{ const old=await caches.match(key), net=fetch(q,{cache:'no-cache'}).then(r=>save(key,r));
    if(!old) return net; net.catch(()=>{});
    try{ return await Promise.race([net,new Promise((_,j)=>setTimeout(()=>j(new Error('slow')),4000))]); }catch(x){ return old; } })()); });
