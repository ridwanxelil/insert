/* RX Insert Studio | PWA registration and installation UI. */
(function(){
 'use strict';
 const status=document.getElementById('pwaStatus');
 const install=document.getElementById('pwaInstallBtn');
 const help=document.getElementById('pwaInstallHelp');
 if(!status||!install||!help)return;
 const secure=window.isSecureContext&&location.protocol!=='file:';
 const supported=secure&&'serviceWorker' in navigator;
 const installed=()=>window.matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 const ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 let promptEvent=null,offlineReady=false;
 function render(){
  install.hidden=!promptEvent||installed();
  if(!supported){
   status.textContent=location.protocol==='file:'?'Yerel dosya olarak açık. PWA kurulumu için HTTPS veya localhost üzerinden açın.':'Bu tarayıcıda PWA desteği kullanılamıyor.';
   help.textContent='';
  }else{
   status.textContent=offlineReady?'Çevrimdışı kullanım hazır.':navigator.onLine?'Çevrimdışı dosyalar hazırlanıyor…':'Çevrimdışı dosyalar henüz hazır değil.';
   if(installed())help.textContent='Uygulama kurulu.';
   else if(promptEvent)help.textContent='Cihazınıza uygulama olarak kurabilirsiniz.';
   else if(ios)help.textContent='Safari paylaşım menüsünden Ana Ekrana Ekle seçeneğini kullanın.';
   else help.textContent='Kurulum için tarayıcı menüsündeki uygulama yükleme seçeneğini kullanabilirsiniz.';
  }
 }
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;render();});
 window.addEventListener('appinstalled',()=>{promptEvent=null;render();});
 window.addEventListener('online',render);
 window.addEventListener('offline',render);
 install.addEventListener('click',async()=>{
  if(!promptEvent)return;
  const pending=promptEvent;promptEvent=null;install.disabled=true;
  try{await pending.prompt();await pending.userChoice;}
  catch(error){console.warn('RX Insert PWA install:',error);}
  finally{install.disabled=false;render();}
 });
 render();
 if(!supported)return;
 navigator.serviceWorker.register('./insert_sw.js',{scope:'./',updateViaCache:'none'}).then(reg=>{
  function watch(worker){
   if(!worker)return;
   worker.addEventListener('statechange',()=>{
    if(worker.state==='activated'){offlineReady=true;render();}
    if(worker.state==='redundant'&&!reg.active)status.textContent='Çevrimdışı hazırlama tamamlanamadı. Bağlantınızı kontrol edip yenileyin.';
   });
  }
  if(reg.active){offlineReady=true;render();}
  watch(reg.installing);watch(reg.waiting);
  reg.addEventListener('updatefound',()=>watch(reg.installing));
  return navigator.serviceWorker.ready;
 }).then(()=>{offlineReady=true;render();}).catch(error=>{
  console.warn('RX Insert service worker:',error);
  status.textContent='Çevrimdışı kurulum tamamlanamadı. HTTPS ve uygulama dosyalarını kontrol edin.';
 });
})();
