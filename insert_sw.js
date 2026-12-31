/* RX Insert Studio | offline application shell.
 * User news, uploads and remote images are excluded; bundled portraits are cached on demand.
 * Scope and cache names are isolated to this application directory.
 */
'use strict';
const SCOPE=new URL(self.registration.scope);
const CACHE_PREFIX='rx-insert:'+encodeURIComponent(SCOPE.href)+':';
const SHELL_CACHE=CACHE_PREFIX+'shell-r9-external-records';
const PORTRAIT_CACHE=CACHE_PREFIX+'portraits-v1';
const FONT_CACHE=CACHE_PREFIX+'fonts-v1';
const FILES=["index.html","insert_data.js","insert_style.css","insert_pwa.js","insert.webmanifest","insert_icon_192.png","insert_icon_512.png"];
const MINISTRY_LOGOS=["images/logos/bakanliklar/adalet-bakanligi.svg","images/logos/bakanliklar/aile-ve-sosyal-hizmetler-bakanligi.svg","images/logos/bakanliklar/calisma-ve-sosyal-guvenlik-bakanligi.svg","images/logos/bakanliklar/cevre-sehircilik-ve-iklim-degisikligi-bakanligi.svg","images/logos/bakanliklar/disisleri-bakanligi.svg","images/logos/bakanliklar/enerji-ve-tabii-kaynaklar-bakanligi.svg","images/logos/bakanliklar/genclik-ve-spor-bakanligi.svg","images/logos/bakanliklar/hazine-ve-maliye-bakanligi.svg","images/logos/bakanliklar/icisleri-bakanligi.svg","images/logos/bakanliklar/kultur-ve-turizm-bakanligi.svg","images/logos/bakanliklar/milli-egitim-bakanligi.svg","images/logos/bakanliklar/milli-savunma-bakanligi.svg","images/logos/bakanliklar/saglik-bakanligi.svg","images/logos/bakanliklar/sanayi-ve-teknoloji-bakanligi.svg","images/logos/bakanliklar/tarim-ve-orman-bakanligi.svg","images/logos/bakanliklar/ticaret-bakanligi.svg","images/logos/bakanliklar/ulastirma-ve-altyapi-bakanligi.svg"];
const ANONYMOUS_SVG=["images/kisiler/anonim-erkek.svg","images/kisiler/anonim-kadin.svg"];
const ASSET_URLS=new Set([...FILES,...MINISTRY_LOGOS,...ANONYMOUS_SVG].map(name=>new URL(name,SCOPE).href));
const PORTRAIT_URLS=new Set(["images/kisiler/abdulkadir-uraloglu.jpg","images/kisiler/akin-gurlek.jpg","images/kisiler/ali-erbas.jpg","images/kisiler/ali-yerlikaya.png","images/kisiler/alparslan-bayraktar.jpg","images/kisiler/bendevi-palandoken.jpg","images/kisiler/birol-kule.jpg","images/kisiler/burhanettin-duran.jpg","images/kisiler/cevdet-yilmaz.jpg","images/kisiler/devlet-bahceli.png","images/kisiler/donald-trump.jpg","images/kisiler/efkan-ala.png","images/kisiler/erol-ozvar.png","images/kisiler/fahrettin-altun.jpg","images/kisiler/fahrettin-koca.png","images/kisiler/fatih-altayli.jpg","images/kisiler/fatih-karahan.png","images/kisiler/hakan-fidan.jpg","images/kisiler/hasan-mandal.jpg","images/kisiler/hulusi-akar.jpg","images/kisiler/huseyin-yayman.jpeg","images/kisiler/ibrahim-kalin.jpg","images/kisiler/ibrahim-yumakli.jpg","images/kisiler/kemal-kilicdaroglu.png","images/kisiler/kemal-memisoglu.jpeg","images/kisiler/mahinur-ozdemir-goktas.jpg","images/kisiler/mansur-yavas.jpg","images/kisiler/mehmet-fatih-kacir.png","images/kisiler/mehmet-nuri-ersoy.png","images/kisiler/mehmet-ozhaseki.png","images/kisiler/mehmet-simsek.jpg","images/kisiler/mehmet-zahid-sobaci.png","images/kisiler/mevlut-cavusoglu.jpg","images/kisiler/mithat-sancar.png","images/kisiler/mucteba-xamaney.png","images/kisiler/murat-kurum.jpg","images/kisiler/mustafa-ciftci.jpg","images/kisiler/mustafa-varank.jpg","images/kisiler/nuh-yilmaz.png","images/kisiler/numan-kurtulmus.jpg","images/kisiler/nurettin-nebati.jpg","images/kisiler/omer-bolat.jpg","images/kisiler/omer-celik.png","images/kisiler/omer-kaci.png","images/kisiler/orhan-aydin.jpg","images/kisiler/osman-askin-bak.png","images/kisiler/ozgur-burak-akkol.png","images/kisiler/ozgur-ozel.jpg","images/kisiler/pervin-buldan.jpg","images/kisiler/recep-tayyip-erdogan.jpg","images/kisiler/rifat-hisarciklioglu.jpeg","images/kisiler/rusen-cakir.jpg","images/kisiler/salih-tanrikulu.jpg","images/kisiler/semih-yalcin.png","images/kisiler/serda-tandogan.png","images/kisiler/shehbaz-sharif.jpg","images/kisiler/tankut-turnaoglu.png","images/kisiler/tarkan-zengin.png","images/kisiler/tunc-soyer.png","images/kisiler/uzeyir-dogan.png","images/kisiler/vedat-isikhan.jpg","images/kisiler/volodymyr-zelensky.jpg","images/kisiler/yasar-guler.jpg","images/kisiler/yilmaz-tunc.png","images/kisiler/yusuf-tekin.jpg"].map(path=>new URL(path.split('/').map(encodeURIComponent).join('/'),SCOPE).href));
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(SHELL_CACHE);
  await cache.addAll([...ASSET_URLS].map(url=>new Request(url,{cache:'reload'})));
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const names=await caches.keys();
  await Promise.all(names.filter(name=>name.startsWith(CACHE_PREFIX+'shell-')&&name!==SHELL_CACHE).map(name=>caches.delete(name)));
  await self.clients.claim();
 })());
});
// Revalidate app assets online, use the prepared release cache offline.
async function appResponse(request,key,cacheName=SHELL_CACHE){
 const cache=await caches.open(cacheName);
 const stored=await cache.match(key);
 try{
  const response=await fetch(request);
  if(response.ok){try{await cache.put(key,response.clone());}catch(error){console.warn('RX Insert cache write:',error);}return response;}
  return stored||response;
 }catch(error){return stored||Response.error();}
}
// Optional Google Fonts assets are cached after a successful online load;
// fonts never block installation and user media are excluded.
async function fontResponse(request){
 const cache=await caches.open(FONT_CACHE);
 const stored=await cache.match(request);
 if(stored)return stored;
 try{
  const response=await fetch(request);
  if(response.ok||response.type==='opaque'){
   try{
    await cache.put(request,response.clone());
    const keys=await cache.keys();
    if(keys.length>64)await Promise.all(keys.slice(0,keys.length-64).map(key=>cache.delete(key)));
   }catch(error){console.warn('RX Insert font cache:',error);}
  }
  return response;
 }catch(error){return Response.error();}
}
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 const canonical=new URL(url.pathname,url.origin).href;
 // Klasör adresi (./) çevrimdışı da index.html açar.
 if(canonical===SCOPE.href){event.respondWith(appResponse(request,new URL('index.html',SCOPE).href));return;}
 if(canonical===new URL("insert_data.js",SCOPE).href){event.respondWith(appResponse(new Request(request,{cache:"no-store"}),canonical));return;}
 if(ASSET_URLS.has(canonical)){
  event.respondWith(appResponse(request,canonical));
  return;
 }
 if(PORTRAIT_URLS.has(canonical)){event.respondWith(appResponse(request,canonical,PORTRAIT_CACHE));return;}
 const googleFont=['https://fonts.googleapis.com','https://fonts.gstatic.com'].includes(url.origin)
  && ['style','font'].includes(request.destination);
 if(googleFont)event.respondWith(fontResponse(request));
});
