// Check the controller of this window. Safari and a Home Screen app can
// have different storage, so a past visit is never proof of offline access.
const saveLabels={saving:'Saving…',ready:'Ready offline',failed:'Retry offline',unsupported:'Offline PDF'};
let saveState='saving';
const statusIcon=()=>icon(saveState==='ready'?'check':'download',17);
function saveButton(){
 return '<button class="availability" data-open="offline" aria-haspopup="dialog" aria-label="Offline access and PDF" data-state="'+saveState+'">'+statusIcon()+'<span aria-live="polite">'+saveLabels[saveState]+'</span></button>'
}
function changeState(state){
 saveState=state;
 for(const button of document.querySelectorAll('.availability')){
   button.dataset.state=state;
   button.querySelector('span').textContent=saveLabels[state];
   button.querySelector('svg').outerHTML=statusIcon();
 }
 const status=$('save-progress');
 if(status)status.innerHTML=offlineStatus();
}
function offlineStatus(){
 const text={
  saving:'Keep this window open while the guide saves.',
  ready:'All 43 steps, the board, animations and Ściąga are saved in this app. External links and new PDF downloads need a connection.',
  failed:'The saved copy could not be verified. Connect to the internet and try again, or save the PDF below.',
  unsupported:'This browser can’t save the web app here. Open the guide in Safari or download the PDF.'
 };
 return '<b>'+saveLabels[saveState]+'</b><p>'+text[saveState]+'</p>'+(saveState==='failed'?'<button class="text-link" id="retry-save">Try again</button>':'')
}
function travelSheet(){
 const installed=navigator.standalone||matchMedia('(display-mode: standalone)').matches;
 return '<div id="save-progress" aria-live="polite">'+offlineStatus()+'</div>'+
   (installed?'':'<h3>On your iPhone</h3><p>In Safari, tap <b>Share</b> and <b>Add to Home Screen</b>. Turn on <b>Open as Web App</b> and tap <b>Add</b>.</p><p>Open Kolejka from its new icon while online. Wait for <b>Ready offline</b> there before leaving.</p>')+
   '<h3>Before you travel</h3><p>Try opening the guide from its icon in Airplane Mode. For a backup, download the illustrated PDF while connected and save it in Files under <b>On My iPhone</b>.</p>'+
   '<a class="pdf-link" download="Kolejka.pdf" href="./Kolejka.pdf">'+icon('download',20)+'Download PDF · 3.8 MB</a>';
}
let checking=false;
async function ensureSaved(){
 if(checking)return;
 if(!('serviceWorker' in navigator)||location.protocol==='file:'){changeState('unsupported');return}
 checking=true;
 if(saveState!=='ready')changeState('saving');
 let timer,port;
 try{
  const service=navigator.serviceWorker;
  const script=new URL('./sw.js',location.href);
  const controlled=()=>service.controller?.scriptURL.split('?')[0]===script.href;
  const check=async()=>{
   if(!controlled()){
    await service.register('./sw.js',{scope:'./',updateViaCache:'none'});
    await service.ready;
    if(!controlled())
      await new Promise(resolve=>service.addEventListener('controllerchange',resolve,{once:true}));
   }
   if(!controlled())return false;
   const channel=new MessageChannel();
   port=channel.port1;
   return new Promise(resolve=>{
    port.onmessage=event=>resolve(event.data===true);
    service.controller.postMessage('check-saved-guide',[channel.port2]);
   });
  };
  const ok=await Promise.race([check(),new Promise(resolve=>{timer=setTimeout(()=>resolve(false),25000)})]);
  changeState(ok?'ready':'failed');
 }catch{changeState('failed')}
 finally{clearTimeout(timer);port?.close();checking=false}
}
window.addEventListener('pageshow',ensureSaved);
window.addEventListener('online',ensureSaved);
window.addEventListener('offline',ensureSaved);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)ensureSaved()});
navigator.serviceWorker?.addEventListener('controllerchange',ensureSaved);
document.addEventListener('click',e=>{if(e.target.closest('#retry-save'))ensureSaved()});
