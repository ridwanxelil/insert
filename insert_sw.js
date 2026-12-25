/* RX Insert Studio | offline application shell.
 * User news, uploads and remote images are excluded; bundled portraits are cached on demand.
 * Scope and cache names are isolated to this application directory.
 */
'use strict';
const SCOPE=new URL(self.registration.scope);
const CACHE_PREFIX='rx-insert:'+encodeURIComponent(SCOPE.href)+':';
const SHELL_CACHE=CACHE_PREFIX+'shell-79932c84a6dc';
const PORTRAIT_CACHE=CACHE_PREFIX+'portraits-v1';
const FONT_CACHE=CACHE_PREFIX+'fonts-v1';
const FILES=["insert.html","insert_style.css","insert_pwa.js","insert.webmanifest","insert_icon_192.png","insert_icon_512.png"];
const MINISTRY_LOGOS=["images/logos/bakanliklar/adalet-bakanligi.svg","images/logos/bakanliklar/aile-ve-sosyal-hizmetler-bakanligi.svg","images/logos/bakanliklar/calisma-ve-sosyal-guvenlik-bakanligi.svg","images/logos/bakanliklar/cevre-sehircilik-ve-iklim-degisikligi-bakanligi.svg","images/logos/bakanliklar/disisleri-bakanligi.svg","images/logos/bakanliklar/enerji-ve-tabii-kaynaklar-bakanligi.svg","images/logos/bakanliklar/genclik-ve-spor-bakanligi.svg","images/logos/bakanliklar/hazine-ve-maliye-bakanligi.svg","images/logos/bakanliklar/icisleri-bakanligi.svg","images/logos/bakanliklar/kultur-ve-turizm-bakanligi.svg","images/logos/bakanliklar/milli-egitim-bakanligi.svg","images/logos/bakanliklar/milli-savunma-bakanligi.svg","images/logos/bakanliklar/saglik-bakanligi.svg","images/logos/bakanliklar/sanayi-ve-teknoloji-bakanligi.svg","images/logos/bakanliklar/tarim-ve-orman-bakanligi.svg","images/logos/bakanliklar/ticaret-bakanligi.svg","images/logos/bakanliklar/ulastirma-ve-altyapi-bakanligi.svg"];
const ANONYMOUS_SVG=["images/kisiler/anonim-erkek.svg","images/kisiler/anonim-kadin.svg"];
const ASSET_URLS=new Set([...FILES,...MINISTRY_LOGOS,...ANONYMOUS_SVG].map(name=>new URL(name,SCOPE).href));
const PORTRAIT_URLS=new Set(["images/kisiler/abdulkadîr_uraloglu.jpg","images/kisiler/akin_ gürlek.jpg","images/kisiler/ali_erbaş.jpg","images/kisiler/ali_yerlikaya.png","images/kisiler/alihan_kuriş.jpg","images/kisiler/alparslan_bayraktar.jpg","images/kisiler/anonim_erkek.png","images/kisiler/anonim_kadin.png","images/kisiler/bendevi_palandöken.jpg","images/kisiler/burhanettin-duran.jpg","images/kisiler/cevdert_yılmaz.jpg","images/kisiler/cevdetyilmaz.jpg","images/kisiler/devlet_bahçeli_copy.png","images/kisiler/donald_trump_(2).jpg","images/kisiler/efkan_ala.png","images/kisiler/erol-ozvar.jpg","images/kisiler/erol_ozvar.png","images/kisiler/fahrettin_altun.jpg","images/kisiler/fahrettin_koca_sağlı_ bakanı.png","images/kisiler/fatih_altayli.jpg","images/kisiler/fatih_kacır.jpg","images/kisiler/fatih_karahan_copy.png","images/kisiler/hakan_fidan.jpg","images/kisiler/hakan_fîdan_(1).jpg","images/kisiler/hasan_mandal.jpg","images/kisiler/hazal_kaya.jpg","images/kisiler/hulusi_akar.jpg","images/kisiler/hüseyin_yayman_-_paştmirê_sereyê_ak_parti.jpeg","images/kisiler/ibrahim_kalın.jpg","images/kisiler/ibrahim_yumakli.jpg","images/kisiler/kemal_kılıçdaroğlu.png","images/kisiler/kemal_memişoğlu.jpeg","images/kisiler/mahinur_özdemir_göktaş_(7).jpg","images/kisiler/mansur_yavaş.jpg","images/kisiler/mehmet_fatih_kacır.png","images/kisiler/mehmet_nurî_ersoy.png","images/kisiler/mehmet_ozhasekî.png","images/kisiler/mehmet_zahid_sobaci_copy.png","images/kisiler/mehmet_şimşek_(1).jpg","images/kisiler/mevlüt_çavuşoğlu.jpg","images/kisiler/mithat_sancar.png","images/kisiler/mucteba_xamaney_copy.png","images/kisiler/murat_kurum (2).jpg","images/kisiler/murat_kurum.jpg","images/kisiler/mustafa_varank_-_wezîrê_pîşesazî_û_teknolojiyêî.jpg","images/kisiler/mustafa_çiftçi_-_wezîrê_karên_navxweyî_.jpg","images/kisiler/nuh_yılma_ copy.png","images/kisiler/numan_kurtulmuş_copy.jpg","images/kisiler/nurettin_nebati.jpg","images/kisiler/omer-celik-1-mayis-mesaji-2025_copy.png","images/kisiler/orhan-aydin-fotograf-scaled.jpg","images/kisiler/osman_aşkin_bak.png","images/kisiler/pervin_buldan.jpg","images/kisiler/recep_tayyîp_erdogan.jpg","images/kisiler/rekabet-kurulu-baskani-birol-kule-1644015.jpg","images/kisiler/rifat_hisarciklioğlu.jpeg","images/kisiler/ruşen_çakir.jpg","images/kisiler/salih_tanrıkulu.jpg","images/kisiler/semih_yalçin.png","images/kisiler/serda_tandoğan_kurui_.png","images/kisiler/shehbaz_sharif.jpg","images/kisiler/tankut_turnaoğlu.png","images/kisiler/tarkan_zengin.png","images/kisiler/tunç_soyer.png","images/kisiler/vedat_işıkhan.jpg","images/kisiler/volodymyr_zelensky.jpg","images/kisiler/yasar-guler.jpg","images/kisiler/yilmaz_tunç.png","images/kisiler/yusuf_tekin.jpg","images/kisiler/ömer_bolat_t.jpg","images/kisiler/ömer_kacı_ copy.png","images/kisiler/ömer_çelik.png","images/kisiler/özgür_burak_akkol.png","images/kisiler/özgür_özel.jpg","images/kisiler/üzeyir_doğan_-_pisporê_piyaseya_sermayeyê.png"].map(path=>new URL(path.split('/').map(encodeURIComponent).join('/'),SCOPE).href));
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
 if(ASSET_URLS.has(canonical)){
  event.respondWith(appResponse(request,canonical));
  return;
 }
 if(PORTRAIT_URLS.has(canonical)){event.respondWith(appResponse(request,canonical,PORTRAIT_CACHE));return;}
 const googleFont=['https://fonts.googleapis.com','https://fonts.gstatic.com'].includes(url.origin)
  && ['style','font'].includes(request.destination);
 if(googleFont)event.respondWith(fontResponse(request));
});
