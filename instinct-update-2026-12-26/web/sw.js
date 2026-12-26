'use strict';
const CACHE='ufuq-recovered-assets-v1';const scope=new URL('./',self.location.href);
const fonts=['cairo-arabic-400-800','cairo-latin-400-800','inter-latin-400-800','noto-sans-arabic-arabic-400-800','noto-sans-arabic-latin-400-800','tajawal-arabic-400','tajawal-arabic-700','tajawal-latin-400','tajawal-latin-700'];
const tails=['lesson','word-1','word-2','word-3','word-4','sentence-1','sentence-2'];
const urls=['./','index.html','compat.js','logo.svg','style.css','fonts.css','data.js','app.js','exams.js','recovered-extension.js','audio-manifest.js','audio-ui.js','curriculum.js',...fonts.map(x=>`fonts/${x}.woff2`),...[1,2,3,4,5,6].flatMap(g=>tails.map(x=>`audio/p${g}-${x}.mp3`))];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(urls)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
async function offlineRange(req,full){
 const range=req.headers.get('range');if(!range||!req.url.endsWith('.mp3'))return full;
 const m=/^bytes=(\d+)-(\d*)$/.exec(range);const data=await full.arrayBuffer();const n=data.byteLength;
 if(!m||+m[1]>=n||m[2]&&+m[2]<+m[1])return new Response(null,{status:416,headers:{'Content-Range':`bytes */${n}`}});
 const start=+m[1],end=m[2]?Math.min(+m[2],n-1):n-1;
 return new Response(data.slice(start,end+1),{status:206,headers:{'Content-Type':'audio/mpeg','Accept-Ranges':'bytes','Content-Range':`bytes ${start}-${end}/${n}`,'Content-Length':String(end-start+1)}});
}
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE);const known=await c.match(r,{ignoreSearch:true});if(known)return offlineRange(r,known);try{return await fetch(r)}catch{return r.mode==='navigate'?((await c.match('index.html'))||Response.error()):Response.error()}})());});
