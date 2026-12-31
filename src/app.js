const page=$('page'),controls=$('controls'),sheet=$('sheet'),paper=$('paper');
const HOME=-1;
const memoryKey='kolejka.guide.position.2';
let at=HOME,area=-1;
try {
 // The old edition used 0 for the cover. All later lesson indices still match.
 const previous=Number(localStorage.getItem('kolejka.guide.position.1'));
 const saved=Number(localStorage.getItem(memoryKey)??(previous>0?previous:HOME));
 if(Number.isInteger(saved)&&pages[saved])at=saved;
}catch{}
const params=new URLSearchParams(location.search);
const justUpdated=params.has('updated');
let resumeAt=justUpdated?at:HOME;
if(justUpdated)at=HOME;
if(justUpdated||params.has('migrated'))history.replaceState(null,'',location.pathname);
const brand=document.querySelector('.brand');
brand.dataset.step=HOME;
$('menu').innerHTML=icon('menu',22)+'Chapters';
$('quick').innerHTML=icon('book',21)+'Ściąga';
$('close').innerHTML=icon('close',23);
function drawCover(){
 page.innerHTML=`<div class="poster">
 <div class="title-block">
 <h1 lang="pl">KOLEJKA</h1><div class="rubber">HOW TO PLAY</div>
 <div class="facts"><span>${icon('people')}2–5 players</span><span>${icon('clock',19)}60 min</span><span>${icon('person',19)}Ages 12+</span></div>
 </div>
 <img class="street" width="1902" height="827" alt="A queue outside a Polish grocery store, in the style of a 1980s poster" src="${street}">
 </div>
 <section class="lesson">
  <div class="kicker"><span>Poland, 1980s</span><i></i>${saveButton()}</div>
  <h2 tabindex="-1" id="lesson-title">What’s the queue for?</h2>
  <p>The shelves are nearly bare. A line is forming outside <em lang="pl">Spożywczy</em>, but nobody knows what the truck will bring. Where will you send your family?</p>
 </section>`;
 controls.innerHTML=`<button data-step="${first[0]}" class="primary">Start guide${icon('next',24)}</button>`;
 $('announcement').textContent='Kolejka · '+$('lesson-title').textContent;
}
function kicker(ch){
 return `<div class="kicker"><span class="chapter-num">${number(ch+1)}</span><span>${sections[ch]}</span><i></i><span class="position">${number(at-first[ch]+1)} / ${number((first[ch+1]??pages.length)-first[ch])}</span></div>`
}
function drawStep(){
 document.body.classList.toggle('cover',at===HOME);
 brand.innerHTML=mark+(at===HOME?'':'<span>Kolejka</span>');
 if(at===HOME){
  document.body.classList.remove('map');
  return drawCover();
 }
 const p=pages[at],explore=p.map&&area>=0;
 const title=explore?areas[area][0]:p.title;
 const body=explore?areas[area][4]:p.body;
 const phase=p.phase===undefined?'':`<b>Tue · ${p.phase+1}/6</b>`;
 const badge=p.tag?`<div class="phase">${phase}<span lang="pl">${p.tag}</span></div>`:'';
 const info=`<section class="lesson">
  ${badge}
  <h2 tabindex="-1" id="lesson-title">${title}</h2>
  <p>${body}</p>
  ${p.note?`<aside>${p.note}</aside>`:''}
  ${explore?'':p.link||''}
  ${p.map?`<div class="map-keys">${explore?`<button data-area="-1" class="return">${icon('back',17)}Full board</button>`:''}<button class="text-link" data-open="areas">${icon('map',17)}Board index</button></div>`:''}
 </section>`;
 document.body.classList.toggle('map',!!p.map&&!explore);
 page.innerHTML=`${kicker(p.ch)}<div class="spread">
   <div class="visual ${p.map&&!explore?'board-overview':''}">
    <div id="figure" class="${p.static&&!explore?'plain':''}">${explore?spot(area):p.visual()}</div>
    ${!p.static||explore?`<button id="replay" aria-label="Replay animation" title="Replay animation">${icon('replay',18)}Replay</button>`:''}
   </div>${info}</div>`;
 const last=at===pages.length-1;
 const progress=`<div class="segments" aria-label="Chapter ${p.ch+1} of 6">${sections.map((s,i)=>`<span class="${p.ch>=i?'active':''}"></span>`).join('')}</div>`;
 const nextLabel=last?'Go to setup':at+1===first[1]?'Your board':at+1===first[2]?'Setup':at+1===first[3]?'Sample day':at+1===first[4]?'Cards':at+1===first[5]?'Tips & history':'Next';
 controls.innerHTML=`<button data-step="${at-1}" class="back-btn">${icon('back',20)}Back</button>${progress}<button data-step="${last?first[2]:at+1}" class="primary">${nextLabel}${icon('next',24)}</button>`;
 $('announcement').textContent=sections[p.ch]+' · '+title;
 mountPhoto();
}
function go(i,a=-1,focus=false){
 if(!Number.isInteger(i)||(i!==HOME&&!pages[i]))return;
 if(sheet.open)sheet.close();
 at=i;area=a;resumeAt=HOME;
 try {localStorage.setItem(memoryKey,String(at))}catch{}
 drawStep();
 window.scrollTo(0,0);
 if(focus)$('lesson-title').focus({preventScroll:true});
}
const tabs={phases:'Phases',cards:'Cards',players:'Setup',lists:'Lists',faq:'FAQ'};
function disclosure(question,answer){
 return `<details><summary>${question}${icon('plus',18)}</summary><div>${answer}</div></details>`
}
function refContent(key){
 if(key==='offline')return travelSheet();
 if(key==='chapters')return '<div class="travel-row"><b>Offline &amp; PDF</b>'+saveButton()+'</div>'+
  `<div class="update-row"><button id="update-guide" ${updating?'disabled':''}>${icon('replay',19)}Get latest version</button><div role="status" id="update-status">${updating?'Downloading the latest guide…':''}</div></div>`+
  (at===HOME&&resumeAt!==HOME?`<button class="text-link" data-step="${resumeAt}">Resume · ${pages[resumeAt].title}</button>`:'')+
  sections.map((s,i)=>`<button class="chapter-row" data-step="${first[i]}" ${i===pages[at]?.ch?'aria-current="step"':''}><span>${number(i+1)}</span><div><b>${s}</b><small>${['Goal, phases and winning','Shops, queues and cards','Prepare a four-player game','Tuesday, from queues to closing','Ten animated examples','Strategy and life in the PRL'][i]}</small></div>${icon('forward',19)}</button>`).join('')+`<button class="text-link" data-open="phases">${icon('book',20)}Ściąga · Quick reference</button>`;
 if(key==='areas')return areas.map(([title],i)=>`<button class="area-row" data-location="${i}">${title}${icon('forward',18)}</button>`).join('');
 if(key==='phases')return `<p><b>First day</b> · Place families and spekulanci during setup, then go straight to phase 2.</p>`+phases.map(([name,en,rule],i)=>disclosure(`<span><small>${number(i+1)} · ${en}</small>${name}</span>`,rule+`<button class="text-link" data-step="${pages.findIndex(p=>p.phase===i)}">See walkthrough ${icon('next',16)}</button>`)).join('')+disclosure('Sobota',saturday+' With two players, wait for the second Saturday to reshuffle deliveries.');
 if(key==='cards')return `<p>Each play must have an effect. No card affects the bazar. The first five moves work even at empty or closed shops.</p>`+cards.map(([name,body,limit],i)=>disclosure(name,body+' '+limit+`<button class="text-link" data-step="${first[4]+i}">Watch example ${icon('next',16)}</button>`)).join('');
 if(key==='players')return playerTable()+`<p>${chartHelp}</p><p>${adjacent}</p><p>Highest number starts. With two players, wait until the second Saturday to reshuffle deliveries.</p><button class="text-link" data-step="${first[2]}">Step-by-step setup ${icon('next',17)}</button>`;
 if(key==='lists')return `<p>Match any goods of each listed category. The other category counts as surplus.</p>`+lists.map(([name,qty],i)=>disclosure(`<span><small>NR ${i+1}</small>${name}</span>`,[4,3,2,1].map(n=>`<div class="list-row"><i style="background:${colors[qty.indexOf(n)]}"></i>${shops[qty.indexOf(n)]}<b>× ${n}</b></div>`).join(''))).join('');
 return faq.map(pair=>disclosure(...pair)).join('')+sources;
}
function showSheet(key){
 const ref=!!tabs[key];
 $('sheet-name').innerHTML=ref?'Ściąga <small>Quick reference</small>':key==='offline'?'Offline &amp; PDF':key==='areas'?'Board index':'Chapters';
 $('tabs').hidden=!ref;
 $('tabs').innerHTML=ref?Object.entries(tabs).map(([k,t])=>`<button data-open="${k}" ${k===key?'aria-current="page"':''}>${t}</button>`).join(''):'';
 paper.innerHTML=refContent(key);
 if(!sheet.open)sheet.showModal();
 else ($('tabs').querySelector('[aria-current]')||$('close')).focus({preventScroll:true});
 paper.scrollTop=0;
}
sheet.addEventListener('click',e=>{
 if(e.target!==sheet)return;
 const r=sheet.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)sheet.close();
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(b.id==='close'){sheet.close();return}
 if(d.open){showSheet(d.open);return}
 if(d.location!==undefined){go(first[1],+d.location,true);return}
 if(d.area!==undefined){go(at,+d.area,e.detail===0);return}
 if(d.step!==undefined){go(+d.step,-1,e.detail===0);return}
 if(b.id==='replay'){
  const f=$('figure');
  f.innerHTML=pages[at].map?spot(area):pages[at].visual();mountPhoto();
  b.classList.remove('again');void b.offsetWidth;b.classList.add('again');
  $('announcement').textContent='Replaying '+$('lesson-title').textContent;
 }
});
document.addEventListener('keydown',e=>{
 if(sheet.open||e.altKey||e.metaKey||e.ctrlKey)return;
 if(e.key==='ArrowRight')go(at+1,-1,true);
 if(e.key==='ArrowLeft')go(at-1,-1,true);
 if(e.key==='Escape'&&area>=0)go(at,-1,true);
});
let start=null;
page.addEventListener('touchstart',e=>{
 start=null;
 if(e.touches.length!==1||e.target.closest('button,a,summary')||window.visualViewport?.scale>1.1)return;
 const t=e.touches[0];
 if(t.clientX>24&&t.clientX<innerWidth-24)start=[t.clientX,t.clientY,Date.now()];
},{passive:true});
page.addEventListener('touchcancel',()=>{start=null});
page.addEventListener('touchend',e=>{
 if(!start||e.touches.length)return;
 const [x,y,time]=start,t=e.changedTouches[0],dx=t.clientX-x;
 start=null;
 if(Date.now()-time<820&&Math.abs(dx)>58&&Math.abs(dx)>1.8*Math.abs(t.clientY-y))go(at+(dx<0?1:-1));
},{passive:true});
drawStep();
if(justUpdated){
 const label=page.querySelector('.kicker span');
 const original=label.textContent;
 label.className='updated';
 label.textContent='Guide updated';
 $('announcement').textContent='Guide updated. '+$('lesson-title').textContent;
 setTimeout(()=>{label.textContent=original;label.className=''},3500);
}
