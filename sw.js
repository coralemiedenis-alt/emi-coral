const CACHE='emi-coral-v19';
const SHELL=['./','index.html','manifest.json','firebase-config.js','icon.svg','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  const u=e.request.url;
  if(e.request.method!=='GET')return;
  const meu=u.startsWith(self.location.origin);
  const lib=u.includes('fonts.googleapis.com')||u.includes('fonts.gstatic.com')||u.includes('www.gstatic.com/firebasejs/');
  if(!meu&&!lib)return; // Firestore e login passam direto
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(meu?caches.match('index.html'):undefined))));
});
