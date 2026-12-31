const $=id=>document.getElementById(id);
const number=n=>String(n).padStart(2,'0');
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const symbols={
 globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M3 15v5h18v-5"/>',
 menu:'<path d="M2 5h20M2 12h20M2 19h20"/>',
 book:'<path d="M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15"/>',
 next:'<path d="M3 12h18m-8-8 8 8-8 8"/>',back:'<path d="M21 12H3m8 8-8-8 8-8"/>',
 close:'<path d="m5 5 14 14M5 19 19 5"/>',
 clock:'<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/>',
 person:'<circle cx="12" cy="6.7" r="3.7"/><path d="M5 21v-2a7 6 0 0 1 14 0v2Z"/>',
 people:'<circle cx="9" cy="7.5" r="3.4"/><path d="M2 20v-1a7 5.5 0 0 1 14 0v1ZM15 4.5a3.4 3.4 0 0 1 0 6.3M18.5 14q4 1 4 6"/>',
 replay:'<path d="M4 10a8.5 8.5 0 1 1 1.5 7M4 4v6h6"/>',
 plus:'<path d="M4 12h16M12 4v16"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 map:'<path d="m2 5 7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17m6-14v17"/>',
 grid:'<path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 forward:'<path d="m9 5 7 7-7 7"/>',
 reset:'<path d="M5 5v5h5M5 10a8 8 0 1 1 1 7"/>'
};
function icon(name,size=21){return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${symbols[name]}</svg>`}
const mark=`<svg width="55" height="34" viewBox="0 0 60 36" fill="currentColor" aria-hidden="true">${[9,30,51].map((x,i)=>`<g transform="translate(${x} ${i===1?0:6}) scale(${i===1?1:.82})"><circle cy="8" r="7"/><path d="M-4 14h8C4 23 10 24 10 31H-10C-10 24-4 23-4 14ZM-11 32H11V35H-11Z"/></g>`).join('')}</svg>`;
const ink='#1e2c3d',red='#b73021',cream='#fff2d7';
const pen={R:'#ce4132',B:'#286a99',G:'#357254',Y:'#e1a72e',S:'#25232a'};
const namesEN={R:'Red',B:'Blue',G:'Green',Y:'Yellow',S:'Spekulant'};
const namesPL={R:'Czerwony',B:'Niebieski',G:'Zielony',Y:'Żółty',S:'Spekulant'};
const pawnLetter=c=>isPL?namesPL[c][0]:c;
function wrap(inner,x=0,y=0,s=1,deg=0){return `<g transform="translate(${x} ${y}) rotate(${deg}) scale(${s})">${inner}</g>`}
function move(inner,dx=0,dy=0,delay=0,duration=.75,appear=false){
 if(reduced())return inner;
 return `<g class="moving" style="--t:${duration}s;--wait:${delay}s;--dx:${dx}px;--dy:${dy}px;--opacity:${appear?0:1}">${inner}</g>`
}
function pop(inner,delay=0){return move(inner,0,-13,delay,.42,true)}
function label(t,x,y,size=14,fill=ink,anchor='middle',face='label'){
 return `<text x="${x}" y="${y}" class="${face}" font-size="${size}" text-anchor="${anchor}" fill="${fill}">${t}</text>`
}
function box(x,y,w,h,fill=cream,stroke=ink,r=3){return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="1.8"/>`}
function line(x,y,x2,y2,dash='0',color=ink){return `<path d="M${x} ${y}L${x2} ${y2}" stroke="${color}" stroke-width="1.5" stroke-dasharray="${dash}"/>`}
function pawn(c,x,y,s=1){
 const color=pen[c];
 return wrap(`<ellipse cx="2" cy="20" rx="17" ry="4" fill="#182538" opacity=".2"/><path d="M-6-6C-6 5-14 8-14 18Q0 23 14 18C14 8 6 5 6-6A11 11 0 1 0-6-6" stroke="#fff5dc" stroke-width="5" stroke-linejoin="round" fill="${color}"/><path d="M-6-6C-6 5-14 8-14 18Q0 23 14 18C14 8 6 5 6-6A11 11 0 1 0-6-6" stroke="#222b33" stroke-width="1.5" fill="${color}"/><path d="M-7-15q1-6 7-6" stroke="white" stroke-width="2.7" fill="none" opacity=".58"/><path d="M-13 14Q0 18 13 14" stroke="#172430" fill="none" opacity=".5" stroke-width="1.5"/>${label(pawnLetter(c),0,12,13,c==='Y'?ink:'white')}`,x,y,s)
}
const pictos=[
 '<path d="M0-5Q-4-10-8-9M1-5q1-7 6-7M-1-4C-18 5-5 13 0 10 7 13 16 3 1-4Z"/><path d="M-3 0Q-8 4-4 7"/>',
 '<rect x="-11" y="-7" width="22" height="15" rx="2"/><path d="M-7 11h14M0-7l6-5m-6 5-5-5"/><rect x="-8" y="-4" width="11" height="9"/><path d="M7-4v1M7 2v1"/>',
 '<path d="M-8-2v-8H8v8M-10 8v4M10 8v4M-7 3V-2H-12V8H12V-2H7V3Z"/>',
 '<path d="M-5-10Q0-2 5-10L12-5 8 0 6-2V11H-6V-2L-8 0-12-5Z"/>',
 '<path d="M-11-7h18v15q0 3 3 3h-18q-3 0-3-3ZM7-4h5V8q0 3-2 3M-7-3h10M-7 1h10M-7 5h6"/>'
];
function pict(i,x,y,s=1,stroke=ink){return wrap(`<g stroke="${stroke}" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${pictos[i]}</g>`,x,y,s)}
function good(i,x,y,s=1,n='',ang=0){
 return wrap(`<rect x="-16" y="-21" width="36" height="49" fill="#152132" opacity=".24" rx="3"/>${box(-18,-24,36,48,'#fff7db',colors[i])}<rect x="-18" y="-24" width="36" height="9" fill="${colors[i]}"/>${pict(i,0,n?-1:3,.94,colors[i])}${n?label('×'+n,0,19,12,colors[i]):line(-11,18,11,18,'0',colors[i])}`,x,y,s,ang)
}
function deck(x,y,s=1,c=red,n=3){
 return wrap(Array.from({length:n},(_,i)=>wrap(box(-24,-32,48,64,c,ink)+box(-20,-28,40,56,'none',cream,1)+label('K',0,11,33,cream),-i*2,-i*2)).join(''),x,y,s)
}
function receipt(t,x,y,w=96){
 return wrap(box(-w/2,-15,w,30,ink,ink,1)+label(t,0,5,15,cream),x,y)
}
function stamp(t,x,y,w=124){
 return wrap(box(-w/2,-18,w,36,'#f9efd9',red,1)+box(4-w/2,-14,w-8,28,'none',red,0)+label(t,0,7,21,red),x,y,1,-7)
}
function drawing(s,alt,h=206){
 return `<svg class="drawing" role="img" aria-label="${alt}" viewBox="0 0 360 ${h}" width="360" height="${h}">${s}</svg>`;
}
function cardArt(i){
 let s='';
 if(i<4){
  const order=['RBGYS','RBGYS','GRBYS','SYGRB'][i];
  const start=['BRGYS','BGRYS','BGRYS','BRGYS'][i];
  s+=receipt('SKLEP',57,43,82)+label(tr('FRONT','PRZÓD'),57,80,11,red)+line(57,87,57,167,'3 3',red)+line(40,158,316,158)+label(tr('WAS','BYŁO'),19,182,10,ink);
  s+=start.split('').map((c,k)=>label(pawnLetter(c),57+61*k,182,13,pen[c]==='#e1a72e'?'#79612a':pen[c],'middle','type')).join('');
  s+=label(tr('AFTER THE CARD','PO ZAGRANIU KARTY'),230,47,12,ink,'middle','type');
  s+=order.split('').map((c,k)=>move(pawn(c,57+61*k,126,1.3),(start.indexOf(c)-k)*61,0,.6,1.1)).join('');
 }else if(i===4){
  s+=receipt('KIOSK',91,35)+receipt('MEBLE',269,35)+line(180,16,180,185,'4 4');
  s+=pawn('G',91,78,.94)+pawn('B',269,78,.94)+move(pawn('Y',269,170,.94),0,-46,.5)+move(pawn('R',269,124,.94),-178,0,.6);
 }else if(i===5||i===6){
  s+=receipt(i===5?'SPOŻYWCZY':tr('TRUCK','SAMOCHÓD'),82,48,124)+receipt(i===5?'MEBLE':'SPOŻYWCZY',269,48,124)+label('→',176,127,32,red);
  s+=good(0,62,118,1.15)+good(i===5?2:0,238,118,1.15)+(i===6?good(0,268,118,1.15):'')+move(good(0,301,118,1.15),-192,0,.55);
 }else if(i===7){
  s+=receipt('KIOSK',83,39)+receipt(tr('HOME','DOM'),275,39)+label('→',175,126,32,red)+move(pawn('B',70,117,1.1),0,53,.66)+move(pawn('R',244,117,1.1)+good(4,301,117,1.2),-174,0,.45);
 }else if(i===8){
  s+=receipt('ODZIEŻ',180,40,118)+good(3,141,110,1.4)+good(3,218,110,1.4)+pop(stamp('REMANENT',180,122,169),.65);
 }else{
  s+=deck(66,100,1.26,ink,4)+label('→',132,107,25,red)+move(good(2,201,98,1.57,2),-137,0,.55,.8,true)+move(good(3,285,98,1.57,3),-221,0,.85,.8,true)+label('KARTY DOSTAWY',242,165,12,ink,'middle','type');
 }
 return drawing(s,cards[i][3]);
}
function listArt(n=2,filled=0){
 let data=lists[n-1],s=box(26,12,308,201,'#fff6dd',ink,1)+label('LISTA ZAKUPÓW',42,39,19,ink,'start')+label('NR '+n,314,38,14,red,'end','type')+line(40,48,320,48)+label(data[0],42,71,16,ink,'start');
 let count=0;
 for(let a=4;a>0;a--){
  let i=data[1].indexOf(a),y=91+(4-a)*33;
  s+=pict(i,55,y,.8,colors[i])+label(shops[i],77,y+5,15,ink,'start')+line(43,y+15,315,y+15,'2 4','#978c74');
  for(let j=0;j<a;j++){
   let x=200+j*31;
   s+=box(x,y-9,18,18,'transparent',colors[i],1);
   if(Array.isArray(filled)?j<filled[i]:count++<filled)s+=pop(`<path d="m${x+3} ${y} 5 6 12-16" fill="none" stroke="${red}" stroke-width="3.2"/>`,.05*count);
  }
 }
 if(filled===0){
  const starter=wrap('<circle r="18" fill="'+pen.B+'" stroke="'+cream+'" stroke-width="3"/>'+label('1',0,7,21,cream),244,28);
  s=move(s,0,90,.1,.6,true)+pop(starter,.78);
 }
 const total=Array.isArray(filled)?filled.reduce((a,b)=>a+b,0):filled;
 return drawing(s,data[0]+tr(', list '+n+' with '+total+' goods collected',', lista nr '+n+'. Zebrano '+total+' z 10 towarów.'),225)
}
function goalArt(){
 let art=label(tr('YOUR FAMILY','TWOJA RODZINA'),180,28,17)+line(20,103,340,103,'3 4')+label(tr('10 GOODS TO COLLECT','10 TOWARÓW DO ZDOBYCIA'),180,130,17);
 for(let i=0;i<5;i++)art+=pop(pawn('R',62+i*59,65,1.12),i*.12);
 const goods=lists[1][1].flatMap((amount,shop)=>Array(amount).fill(shop));
 goods.forEach((shop,n)=>{art+=pop(good(shop,31+n*31+shop*6,165,.77),.72+n*.10)});
 return drawing(art,tr('Five red family pawns and ten goods to collect.','Pięć czerwonych pionków rodziny i dziesięć towarów do zdobycia.'));
}
function familyArt(){
 let s=Array.from({length:5},(_,i)=>pop(pawn('R',60+i*60,47,1.19),i*.17)).join('');
 s+=line(25,82,335,82,'3 4')+deck(83,145,1.12,red,7)+label('7',79,196,13,ink,'middle','type');
 s+=Array.from({length:3},(_,i)=>move(wrap(deck(0,0,1,red,1),196+42*i,i===1?132:139,1,(i-1)*12),-110-42*i,0,.6+.25*i,.6,true)).join('')+label(tr('3 IN HAND','3 NA RĘCE'),239,196,13,ink,'middle','type');
 return drawing(s,tr('Five red pawns, three cards in hand and seven left to draw','Pięć czerwonych pionków, trzy karty na ręce i siedem w talii.'));
}
function resetArt(sat){
 let s=receipt(sat?tr('RETURNED','ZWRÓCONE'):tr('USED','ZUŻYTE'),78,39,108)+receipt(sat?tr('DRAW PILE','TALIA'):'KOSZ',279,39,108)+label('→',176,124,28,red);
 if(sat)s+=move(deck(278,143,1,red,7),-200,-22,.5)+move(deck(288,112,1,red,3),0,-26,.55);
 else s+=move(deck(273,125,1.2,ink,2),-196,0,.5);
 return drawing(s,sat?tr('Shuffle returned cards separately and put them below the unplayed stack.','Potasuj zwrócone karty osobno i wsuń je pod niewykorzystane karty.'):tr('Discard deliveries to kosz.','Odłóż karty dostawy do kosza.'));
}

function weekArt(){
 let s=label('KARTY KOLEJKI',180,25,14,ink,'middle','type')+line(17,39,343,39);
 tr(['MON','TUE','WED','THU','FRI'],['PON','WT','ŚR','CZW','PT']).forEach((day,i)=>{
   const x=46+i*67,count=[3,3,3,1,0][i];
   s+=label(day,x,61,13,ink,'middle','type');
   for(let j=0;j<count;j++)s+=pop(deck(x,121-j*15,.69,red,1),i*.35+j*.09);
   if(!count)s+=pop(box(x-17,99,34,44,'none','#91856b')+line(x-16,141,x+16,101,'0','#91856b'),1.6);
   s+=pop(label(count,x,180,24,i>2?red:ink),i*.35+.24);
 });
 return drawing(s,tr('Playing three cards on Monday, Tuesday and Wednesday leaves one for Thursday and none for Friday.','Jeśli od poniedziałku do środy zagrasz po trzy karty dziennie, na czwartek zostanie jedna, a na piątek żadna.'));
}
