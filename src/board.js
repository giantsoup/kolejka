// All locations refer to the same rectified board.
const W=1360,H=1820,street='STREET_IMAGE',photo=new Image();
let ready=false;
photo.onload=()=>{ready=true; mountPhoto()};
photo.src='BOARD_IMAGE';
function mountPhoto(){
 if(!ready)return;
 document.querySelectorAll('.camera canvas').forEach(el=>{
  const [x,y,w,h]=el.dataset.view.split(',').map(Number);
  el.width=w;el.height=h;
  const ctx=el.getContext('2d');
  if(el.hasAttribute('data-turn')){ctx.translate(w,h);ctx.rotate(Math.PI)}
  ctx.drawImage(photo,x,y,w,h,0,0,w,h);
 })
}
const all=[0,0,W,H],square=[0,0,W,1360],trucks=[0,1350,W,470],center=[355,426,534,505],market=[0,878,886,482],north=[0,0,1280,525],grocery=[0,0,648,408],live=[0,0,1290,555],tv=[620,0,740,470],marketXs=[764,600,446,288,134];
// Measured shop frames on the rectified board, in truck order.
const frames=[[150,198,182,121],[984,104,177,113],[1062,475,118,175],[1037,1068,121,180],[80,413,120,181]];
const points=frames.map(([x,y,w,h])=>[x+w/2,y+h/2]);
const positions=[[363,116,42,0],[950,320,-42,0],[1240,692,0,41],[948,1012,0,-41],[289,646,0,41]];
const home=[['B','R','G','Y','S'],['R','G','Y','B','S'],['G','Y','B','R','S'],['Y','B','R','G','S'],['B','R','G','Y','S']];
function boardAreas(){return [
 ['Spożywczy',182,212,grocery,tr('Groceries arrive on the orange truck. Start the line at K just to the right of the arrow. The queue grows to the right.',
   'Towary spożywcze przyjeżdżają pomarańczowym samochodem. Pierwszy pionek postaw na K, tuż na prawo od strzałki. Kolejne ustawiaj w prawo.')],
 ['RTV-AGD',1120,180,tv,tr('Look for the yellow appliance symbol. The line starts just left of the door and grows to the left.',
   'Znajdź żółty symbol sprzętu RTV-AGD. Kolejka zaczyna się tuż na lewo od drzwi i biegnie w lewo.')],
 ['Meble',1140,538,[821,370,539,620],tr('The purple armchair marks furniture. Goods sit on the chair symbol. The queue runs down from the door.',
   'Fioletowy fotel oznacza sklep meblowy. Na symbolu fotela układaj towary. Kolejka biegnie od drzwi w dół.')],
 ['Odzież',1000,1124,[835,691,525,669],tr('The red garment marks clothing. Start at K just above the red arrow. The line grows upward, away from the door.',
   'Szukaj czerwonego ubrania. Zacznij od K nad czerwoną strzałką. Kolejka biegnie w górę.')],
 ['Kiosk',171,489,[0,313,529,660],tr('Look for the teal symbol. Kiosk goods count by category. The line starts below the arrow and grows down.',
   'Turkus oznacza kiosk. Liczy się każdy towar z kiosku. Od strzałki kolejka biegnie w dół.')],
 ['Kolejka',229,838,[64,447,616,563],tr('Each shop has a KOLEJKA. K is first. Follow the letters away from the door and keep going past A if you need more space.',
   'Przed każdym sklepem widnieje napis KOLEJKA. Zacznij od K i ustawiaj pionki na kolejnych literach, coraz dalej od drzwi. W razie potrzeby ustawiaj pionki także za A.')],
 ['Bazar',487,1163,market,tr('The five piles spell B A Z A R. Match the order on the trucks. The letter under the przekupka tells you which goods cost one for one.',
   'Ułóż pięć stosów na literach B A Z A R w takiej kolejności jak na samochodach. Za towar z pola, na którym stoi przekupka, oddajesz tylko jeden towar.')],
 ['Dostawa',615,563,center,tr('The three dotted spaces at the top hold today’s face-up deliveries. The lower right is the draw pile. At four players, fill the first two spaces.',
   'Na trzech górnych polach z kropkami kładziecie odkryte karty dzisiejszej dostawy. W czwórkę zajmujecie tylko dwa pierwsze pola. Stos do dobierania leży na dole po prawej.')],
 ['Karty kolejki',634,782,[320,493,599,520],tr('This large horizontal space with three figures holds used karty kolejki. They stay here until Saturday.',
   'Na dużym poziomym polu z trzema postaciami odkładajcie zagrane karty kolejki. Zostaną tu do soboty.')],
 [tr('Trucks','Samochody'),681,1573,trucks,tr('This is the separate plansza z samochodami dostawczymi. Keep a stack of goods on each matching truck. The chart shows how many cards go on each.',
   'To osobna plansza z samochodami dostawczymi. Na każdym ułóż stos towarów z pasującym symbolem. Liczbę kart na samochód znajdziesz w tabeli.')],
 ['Kosz',1246,1225,[905,940,455,420],tr('The bin in the corner is for used karty dostawy. At TePeZet, turn the day’s deliveries face down here.',
   'Do kosza w rogu planszy trafiają zużyte karty dostawy. W fazie TePeZet odłóżcie tu zakryte karty z danego dnia.')]
];}
function camera(view,over='',alt=tr('Your Kolejka board','Plansza gry „Kolejka”'),hot=false,turn=false){
 const [x,y,w,h]=view;
 const fit=h/w>1.1?'tall':h/w>.81?'square':h/w<.47?'wide':'';
 const buttons=hot?areas.map(([name,u,v],i)=>`<button class="pin pin${i}" data-area="${i}" style="left:${u/W*100}%;top:${v/H*100}%" aria-label="${tr('Explore','Powiększ')} ${name}"><span>${name}</span></button>`).join(''):'';
 return `<div class="camera ${fit}" style="--aspect:${w}/${h}"><div class="lens"><canvas data-view="${view}" ${turn?'data-turn':''} role="img" aria-label="${alt}"></canvas><svg aria-hidden="true" viewBox="${x} ${y} ${w} ${h}">${over}</svg></div>${buttons}</div>`
}
function focusRing(x,y,w,h){
 return `<rect class="focus-ring" x="${x}" y="${y}" width="${w}" height="${h}" rx="13" fill="#ffd763" fill-opacity=".12" stroke="#fff2b4" stroke-width="8" stroke-dasharray="17 7"/>`
}
function spot(i){
 const a=areas[i],c=a[3];
 let s='';
 if(i<5){s=focusRing(...frames[i])+lane(i,'RBG',true)}
 else if(i===5)s=focusRing(255,619,66,300)+lane(4,'RBGYS',true);
 else if(i===6)s=stalls(0,true);
 else if(i===7)s=deliveries();
 else if(i===8)s=focusRing(413,693,248,161)+pop(wrap(deck(0,0,2.3),540,765,1,90));
 else if(i===9)s=stocked();
 else s=focusRing(1221,1099,119,182)+move(deck(1283,1191,2.14,ink,2),-212,-156,.28,.86,true);
 return camera(c,s,a[0],false,i===9)
}
function lane(i,queue,drop=false,prior='',delay=.25){
 const [x,y,dx,dy]=positions[i];
 return [...queue].map((p,k)=>{
   const piece=pawn(p,x+k*dx,y+k*dy,1.06),j=prior.indexOf(p,queue.slice(0,k).includes(p)?prior.indexOf(p)+1:0);
   if(j>=0&&j!==k)return move(piece,(j-k)*dx,(j-k)*dy,delay,1.05);
   return drop&&j<0?move(piece,0,-74,delay+k*.16,.53,true):piece
 }).join('')
}
function stock(i,count,animate=false){
 const [x,y]=points[i];
 return Array.from({length:count},(_,k)=>{
  const card=good(i,x+46*(k-(count-1)/2),y,1.79);
  return animate?move(card,0,240,.4+k*.26,.75,true):card
 }).join('')
}
function deliveries(){
 return focusRing(413,476,116,180)+focusRing(553,478,120,183)+deck(764,782,2.26,ink)+move(good(0,464,565,2.74,2),300,222,.3,.7,true)+move(good(1,611,565,2.74,3),152,222,.7,.7,true)
}
function stalls(day=0,animate=false,advance=false){
 return marketXs.map((x,k)=>animate?move(good(k,x,1182,2.65),0,184,k*.16,.6,true):good(k,x,1182,2.65)).join('')+vendor(day,animate?1.25:advance?.48:0)
}
function vendor(day,delay=0){
 const badge=wrap(`<circle r="46" fill="${red}" stroke="${cream}" stroke-width="6"/>${label('1:1',0,12,35,cream)}`,marketXs[day],1123);
 return delay?move(badge,day?marketXs[day-1]-marketXs[day]:0,-30,delay,.72,!day):badge
}
function stocked(){
 return [335,550,798,1005,1232].map((x,i)=>move(good(i,x,1523,3.25,9),0,226,i*.19,.65,true)).join('')
}
function startBoard(black=false){
 return camera(square,home.map((q,i)=>lane(i,q.slice(0,black?5:4),true,black?q.slice(0,4).join(''):'',i*.09)).join('')+stalls(),tr('Monday’s five shop queues','Pięć kolejek przed sklepami w poniedziałek'))
}
function tuesday(){
 return camera(square,lane(0,'BRGYSY',true,'BRGYS')+lane(1,'RGYBS')+lane(2,'BRSG',true,'BRS')+lane(3,'YBRGS')+lane(4,'GYSB',true,'GYS')+stalls(1)+move(pawn('R',778,1022,1.35),-230,-40,.35,.85,true),tr('Red at the bazar, Green at Meble, Yellow at Spożywczy, Blue at Kiosk','Czerwony przed bazarem, Zielony przed meblowym, Żółty przed spożywczym, Niebieski przed kioskiem'))
}
function phaseShop(i){
 if(i===0)return camera(live,lane(0,'BRGYSY')+lane(1,'RGYBS')+stock(0,2,true)+stock(1,3,true),tr('Two grocery cards and three appliance cards arrive.','Do sklepów trafiają dwie karty artykułów spożywczych i trzy karty sprzętu RTV-AGD.'));
 if(i===1)return camera(grocery,lane(0,'RBGYSY',false,'BRGYSY',.68)+stock(0,2)+pop(wrap(stamp('PAN TU NIE STAŁ',0,0,174),473,283,1.5),.1),tr('Red swaps places with Blue at Spożywczy.','Czerwony zamienia się miejscami z Niebieskim przed spożywczym.'));
 if(i===2)return camera(tv,lane(1,'SBYGR',false,'RGYBS',.56)+stock(1,3)+pop(wrap(stamp('LISTA SPOŁECZNA',0,0,186),825,171,1.72),.1),tr('Green reverses RTV-AGD, putting the spekulant first.','Zielony odwraca kolejkę przed sklepem RTV-AGD. Spekulant jest teraz pierwszy.'));
 if(i===3)return camera(grocery,lane(0,'GYSY',false,'RBGYSY',1.22)+['R','B'].map((p,k)=>move(pawn(p,438+105*k,323,1.5),363+42*k-438-105*k,116-323,.35+k*.48,.7)+move(good(0,438+105*k,261,1.26),213+46*k-438-105*k,-5,.35+k*.48,.7)).join('')+label(tr('HOME','DOM'),491,390,26,cream),tr('Red and Blue each take a grocery item home.','Czerwony i Niebieski zabierają do domu po jednym artykule spożywczym.'));
 return camera(tv,lane(1,'GRS',false,'SBYGR',1.02)+move(good(1,722,151,1.7),299,7,.3,.8)+wrap(receipt('BAZAR',0,0,72),722,62,1.5)+['B','Y'].map((p,k)=>move(pawn(p,903+100*k,191,1.4),905-k*42-903-100*k,129,.6+k*.36,.8)+move(good(1,903+100*k,121,1.58),1067+46*k-903-100*k,37,.6+k*.36,.8)).join('')+wrap(receipt(tr('HOME','DOM'),0,0,72),957,51,1.5),tr('The spekulant sends one appliance to the bazar. Blue and Yellow take one each.','Spekulant oddaje jedną kartę RTV-AGD na bazar. Niebieski i Żółty biorą po jednej karcie.'));
}
function trade(){
 return camera(market,stalls(1)+move(pawn('R',342,977,1.82),425,40,1.1,.8)+move(good(4,166,1201,2.2),216,-218,.35,.85)+move(good(1,440,977,2.16),160,225,.9,.78)+label(tr('HOME','DOM'),225,977,30,cream),tr('Red trades one Kiosk good for one RTV-AGD at the Tuesday rate.','We wtorek Czerwony wymienia jeden towar z kiosku na jeden ze sklepu RTV-AGD.'))
}
