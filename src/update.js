// Also embedded in update.html, a network-only entry point for older installations.
let updating=false;
const downloadingText=()=>tr('Downloading the latest guide…','Pobieranie najnowszej wersji…');
function updateTarget(file){
 return file+'?updated='+Date.now()+(isPL?'&lang=pl':'');
}
async function updateGuide(){
 if(updating)return;
 updating=true;
 const show=(message)=>{
  const button=document.getElementById('update-guide');
  if(!button)return;
  button.disabled=updating;
  document.getElementById('update-status').textContent=message;
 };
 show(downloadingText());
 let timer;
 try{
  if(location.protocol==='file:')throw new Error('A connection is required');
  if(!navigator.serviceWorker){
   const fresh=updateTarget('./index.html');
   const response=await fetch(fresh,{cache:'reload'});
   if(!response.ok)throw new Error('Guide download failed');
   await response.arrayBuffer();
   location.replace(fresh);
   return;
  }
  // A distinct script URL forces an install even if the worker itself is current
  // and only its saved copy of the guide is stale.
  const script=new URL('./sw.js',location.href);
  script.searchParams.set('refresh',Date.now());
  const install=async()=>{
   const registration=await navigator.serviceWorker.register(script.href,{scope:'./',updateViaCache:'none'});
   const worker=[registration.installing,registration.waiting,registration.active].find(w=>w?.scriptURL===script.href);
   if(!worker)throw new Error('Update was superseded');
   await new Promise((resolve,reject)=>{
    function check(){
     if(worker.state==='activated'||worker.state==='redundant'){
      worker.removeEventListener('statechange',check);
      if(worker.state==='activated')resolve();
      else reject(new Error('Could not save the guide'));
     }
    }
    worker.addEventListener('statechange',check);
    check();
   });
  };
  await Promise.race([install(),new Promise((_,reject)=>{timer=setTimeout(reject,30000)})]);
  location.replace(updateTarget('./'));
 }catch{
  updating=false;
  show(tr('Couldn’t update. Check your connection and try again. Any saved copy is unchanged.','Nie udało się pobrać aktualizacji. Sprawdź połączenie i spróbuj ponownie. Poprzednia kopia pozostaje bez zmian.'));
 }finally{clearTimeout(timer)}
}
document.addEventListener('click',event=>{
 if(event.target.closest('#update-guide'))updateGuide();
});
