let sections,phases,saturday,cards,faq,sources,areas,chartHelp,adjacent,pages,first,names,tabs;
function loadContent(){
 ({sections,phases,saturday,cards,faq,sources}=translatedRules());
 areas=boardAreas();
 names=tr(namesEN,namesPL);
 ({pages,first,chartHelp,adjacent}=translatedGuide());
 tabs=tr({phases:'Phases',cards:'Cards',players:'Setup',lists:'Lists',faq:'FAQ'},
         {phases:'Fazy',cards:'Karty',players:'Start',lists:'Listy',faq:'Pytania'});
}
loadContent();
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
function syncLanguageURL(){
 const url=new URL(location.href);
 url.searchParams.delete('updated');
 url.searchParams.delete('migrated');
 if(isPL)url.searchParams.set('lang','pl');
 else url.searchParams.delete('lang');
 if(url.href!==location.href){
  try{history.replaceState(null,'',url.href)}catch{} // Some offline file viewers block URL changes.
 }
}
syncLanguageURL();
const brand=document.querySelector('.brand');
brand.dataset.step=HOME;
function translateFrame(){
 document.title=tr('Kolejka · How to play','Kolejka · Jak grać');
 brand.setAttribute('aria-label',tr('Kolejka cover','Okładka przewodnika'));
 controls.setAttribute('aria-label',tr('Guide navigation','Nawigacja po przewodniku'));
 $('close').setAttribute('aria-label',tr('Close','Zamknij'));
 $('menu').innerHTML=icon('menu',22)+tr('Chapters','Rozdziały');
}
translateFrame();
function switchLanguage(lang){
 if(sheet.open)sheet.close();
 paper.replaceChildren();
 useLanguage(lang);
 syncLanguageURL();
 loadContent();
 translateFrame();
 drawStep();
 $('lesson-title').focus({preventScroll:true});
}
$('quick').innerHTML=icon('book',21)+'Ściąga';
$('close').innerHTML=icon('close',23);
function drawCover(){
 page.innerHTML=`<div class="poster">
 <div class="title-block">
 <h1 lang="pl">KOLEJKA</h1><div class="rubber">${tr('HOW TO PLAY','JAK GRAĆ')}</div>
 <div class="facts"><span>${icon('people')}${tr('2–5 players','2–5 graczy')}</span><span>${icon('clock',19)}60 min</span><span>${icon('person',19)}${tr('Ages 12+','Od 12 lat')}</span></div>
 </div>
 <img class="street" width="1902" height="827" alt="${tr('A queue outside a Polish grocery store, in the style of a 1980s poster','Kolejka przed sklepem spożywczym w stylu plakatu z lat 80.')}" src="${street}">
 </div>
 <section class="lesson">
  <div class="kicker"><span>${tr('Poland, 1980s','Polska, lata 80.')}</span><i></i>${saveButton()}</div>
  <h2 tabindex="-1" id="lesson-title">${tr('What’s the queue for?','Za czym ta kolejka?')}</h2>
  <p>${tr('The shelves are nearly bare. A line is forming outside <em lang="pl">Spożywczy</em>, but nobody knows what the truck will bring. Where will you send your family?','Półki świecą pustkami. Przed spożywczym już ustawia się kolejka, choć nikt nie wie, co dziś przywiozą. Dokąd wyślesz swoją rodzinę?')}</p>
 </section>`;
 controls.innerHTML=`<button data-step="${first[0]}" class="primary">${tr('Start guide','Zaczynamy')}${icon('next',24)}</button>
 <button class="language" data-lang="${tr('pl','en')}" lang="${tr('pl','en')}">${icon('globe',20)}${tr('Polski','English')}</button>`;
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
 const phase=p.phase===undefined?'':`<b>${tr('Tue','Wt.')} · ${p.phase+1}/6</b>`;
 const badge=p.tag?`<div class="phase">${phase}<span>${p.tag}</span></div>`:'';
 const info=`<section class="lesson">
  ${badge}
  <h2 tabindex="-1" id="lesson-title">${title}</h2>
  <p>${body}</p>
  ${p.note?`<aside>${p.note}</aside>`:''}
  ${explore?'':p.link||''}
  ${p.map?`<div class="map-keys">${explore?`<button data-area="-1" class="return">${icon('back',17)}${tr('Full board','Cała plansza')}</button>`:''}<button class="text-link" data-open="areas">${icon('map',17)}${tr('Board index','Pola planszy')}</button></div>`:''}
 </section>`;
 document.body.classList.toggle('map',!!p.map&&!explore);
 page.innerHTML=`${kicker(p.ch)}<div class="spread">
   <div class="visual ${p.map&&!explore?'board-overview':''}">
    <div id="figure" class="${p.static&&!explore?'plain':''}">${explore?spot(area):p.visual()}</div>
    ${!p.static||explore?`<button id="replay" aria-label="${tr('Replay animation','Powtórz animację')}" title="${tr('Replay animation','Powtórz animację')}">${icon('replay',18)}${tr('Replay','Powtórz')}</button>`:''}
   </div>${info}</div>`;
 const last=at===pages.length-1;
 const progress=`<div class="segments" aria-label="${tr('Chapter '+(p.ch+1)+' of 6','Rozdział '+(p.ch+1)+' z 6')}">${sections.map((s,i)=>`<span class="${p.ch>=i?'active':''}"></span>`).join('')}</div>`;
 const nextChapter=first.indexOf(at+1);
 const nextLabel=last?tr('Go to setup','Przygotowanie'):nextChapter>0?
  tr(['','Your board','Setup','Sample day','Cards','Tips & history'],['','Plansza','Przygotowanie','Przykładowy dzień','Karty','Rady i historia'])[nextChapter]:tr('Next','Dalej');
 controls.innerHTML=`<button data-step="${at-1}" class="back-btn">${icon('back',20)}${tr('Back','Wstecz')}</button>${progress}<button data-step="${last?first[2]:at+1}" class="primary">${nextLabel}${icon('next',24)}</button>`;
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

function disclosure(question,answer){
 return `<details><summary>${question}${icon('plus',18)}</summary><div>${answer}</div></details>`
}
function refContent(key){
 if(key==='offline')return travelSheet();
 if(key==='chapters')return `<div class="languages" role="group" aria-label="${tr('Language','Język')}">
  <button data-lang="en" lang="en" aria-pressed="${!isPL}">${!isPL?icon('check',18):''}English</button>
  <button data-lang="pl" lang="pl" aria-pressed="${isPL}">${isPL?icon('check',18):''}Polski</button>
 </div><div class="travel-row"><b>${tr('Offline &amp; PDF','Offline i PDF')}</b>${saveButton()}</div>`+
  `<div class="update-row"><button id="update-guide" ${updating?'disabled':''}>${icon('replay',19)}${tr('Get latest version','Pobierz najnowszą wersję')}</button><div role="status" id="update-status">${updating?downloadingText():''}</div></div>`+
  (at===HOME&&resumeAt!==HOME?`<button class="text-link" data-step="${resumeAt}">${tr('Resume','Wróć do lekcji')} · ${pages[resumeAt].title}</button>`:'')+
  sections.map((s,i)=>`<button class="chapter-row" data-step="${first[i]}" ${i===pages[at]?.ch?'aria-current="step"':''}><span>${number(i+1)}</span><div><b>${s}</b><small>${tr(['Goal, phases and winning','Shops, queues and cards','Prepare a four-player game','Tuesday, from queues to closing','Ten animated examples','Strategy and life in the PRL'],['Cel gry, fazy dnia i zwycięstwo','Sklepy, kolejki i karty','Rozgrywka dla czterech osób','Wtorek od rana do zamknięcia sklepów','Dziesięć przykładów z animacjami','Strategia i życie w PRL'])[i]}</small></div>${icon('forward',19)}</button>`).join('')+`<button class="text-link" data-open="phases">${icon('book',20)}${tr('Ściąga · Quick reference','Ściąga')}</button>`;
 if(key==='areas')return areas.map(([title],i)=>`<button class="area-row" data-location="${i}">${title}${icon('forward',18)}</button>`).join('');
 if(key==='phases')return `<p>${tr('<b>First day</b> · Place families and spekulanci during setup, then go straight to phase 2.','<b>Pierwszy dzień</b> · Podczas przygotowania ustawcie rodziny i spekulantów. Zacznijcie od fazy 2.')}</p>`+phases.map(([name,en,rule],i)=>disclosure(`<span><small>${number(i+1)} · ${en}</small>${name}</span>`,rule+`<button class="text-link" data-step="${pages.findIndex(p=>p.phase===i)}">${tr('See walkthrough','Zobacz przykład')} ${icon('next',16)}</button>`)).join('')+disclosure('Sobota',saturday+tr(' With two players, wait for the second Saturday to reshuffle deliveries.',' W grze dwuosobowej potasujcie karty dostawy dopiero w drugą sobotę.'));
 if(key==='cards')return `<p>${tr('Each play must have an effect. No card affects the bazar. The first five moves work even at empty or closed shops.','Każda zagrana karta musi coś zmienić. Karty nie działają na bazarze. Pierwszych pięciu można użyć nawet przy pustym lub zamkniętym sklepie.')}</p>`+cards.map(([name,body,limit],i)=>disclosure(name,body+' '+limit+`<button class="text-link" data-step="${first[4]+i}">${tr('Watch example','Zobacz animację')} ${icon('next',16)}</button>`)).join('');
 if(key==='players')return playerTable()+`<p>${chartHelp}</p><p>${adjacent}</p><p>${tr('Highest number starts. With two players, wait until the second Saturday to reshuffle deliveries.','Zaczyna gracz z najwyższym numerem listy. W grze dwuosobowej potasujcie karty dostawy dopiero w drugą sobotę.')}</p><button class="text-link" data-step="${first[2]}">${tr('Step-by-step setup','Przygotowanie krok po kroku')} ${icon('next',17)}</button>`;
 if(key==='lists')return `<p>${tr('Match any goods of each listed category. The other category counts as surplus.','Liczy się dowolny towar z danej kategorii. Towary z kategorii spoza listy to nadwyżka.')}</p>`+lists.map(([name,qty],i)=>disclosure(`<span><small>NR ${i+1}</small>${name}</span>`,[4,3,2,1].map(n=>`<div class="list-row"><i style="background:${colors[qty.indexOf(n)]}"></i>${shops[qty.indexOf(n)]}<b>× ${n}</b></div>`).join(''))).join('');
 return faq.map(pair=>disclosure(...pair)).join('')+sources;
}
function showSheet(key){
 const ref=!!tabs[key];
 $('sheet-name').innerHTML=ref?tr('Ściąga <small>Quick reference</small>','Ściąga'):key==='offline'?tr('Offline &amp; PDF','Offline i PDF'):key==='areas'?tr('Board index','Pola planszy'):tr('Chapters','Rozdziały');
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
 if(d.lang){switchLanguage(d.lang);return}
 if(d.open){showSheet(d.open);return}
 if(d.location!==undefined){go(first[1],+d.location,true);return}
 if(d.area!==undefined){go(at,+d.area,e.detail===0);return}
 if(d.step!==undefined){go(+d.step,-1,e.detail===0);return}
 if(b.id==='replay'){
  const f=$('figure');
  f.innerHTML=pages[at].map?spot(area):pages[at].visual();mountPhoto();
  b.classList.remove('again');void b.offsetWidth;b.classList.add('again');
  $('announcement').textContent=tr('Replaying ','Powtarzanie animacji · ')+$('lesson-title').textContent;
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
 label.textContent=tr('Guide updated','Zaktualizowano');
 $('announcement').textContent=tr('Guide updated. ','Przewodnik zaktualizowany. ')+$('lesson-title').textContent;
 setTimeout(()=>{label.textContent=original;label.className=''},3500);
}
