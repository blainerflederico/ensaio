// Ensaio: guarda o app no aparelho para abrir sem internet.
// Ao publicar uma versão nova, troque o número abaixo.
const V='ensaio-v10';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./fontes/atkinson-hyperlegible-mono-latin-400-normal.woff2','./fontes/atkinson-hyperlegible-mono-latin-700-normal.woff2','./fontes/courier-prime-latin-400-normal.woff2','./fontes/courier-prime-latin-700-normal.woff2','./fontes/ibm-plex-mono-latin-400-normal.woff2','./fontes/ibm-plex-mono-latin-700-normal.woff2','./fontes/jetbrains-mono-latin-400-normal.woff2','./fontes/jetbrains-mono-latin-700-normal.woff2','./fontes/roboto-mono-latin-400-normal.woff2','./fontes/roboto-mono-latin-700-normal.woff2','./fontes/ubuntu-mono-latin-400-normal.woff2','./fontes/ubuntu-mono-latin-700-normal.woff2','./fontes/familjen-grotesk-latin-400-normal.woff2','./fontes/familjen-grotesk-latin-600-normal.woff2','./fontes/familjen-grotesk-latin-700-normal.woff2','./pdf/pdf.min.mjs','./pdf/pdf.worker.min.mjs'];
// Estes cabeçalhos deixam o navegador usar vários núcleos na separação dos instrumentos.
const isola=r=>{if(!r||r.redirected||r.type==='opaque')return r;const h=new Headers(r.headers);h.set('Cross-Origin-Opener-Policy','same-origin');h.set('Cross-Origin-Embedder-Policy','require-corp');h.set('Cross-Origin-Resource-Policy','same-origin');return new Response(r.body,{status:r.status,statusText:r.statusText,headers:h})};
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=='ensaio-ia').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.pathname.includes('/ia/'))return; // o separador guarda os próprios arquivos
  if(u.origin===location.origin){
    // Com internet pega a versão mais nova; sem internet usa a guardada.
    e.respondWith(fetch(r.url,{cache:'no-cache'}).then(res=>{if(res.ok){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})
      .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./index.html'))).then(isola));
  }
});
