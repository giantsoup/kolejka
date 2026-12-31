const shops=['Spożywczy','RTV-AGD','Meble','Odzież','Kiosk'];
const types=['groceries','appliances','furniture','clothes','kiosk goods'];
const colors=['#ae4813','#826607','#665283','#b6323d','#146864'];
const lists=[
  ['Wyposażyć kuchnię', [0,4,3,2,1]],
  ['Wyprawić pierwszą komunię', [4,3,2,1,0]],
  ['Spędzić urlop na działce', [3,2,1,0,4]],
  ['Wysłać dzieci na kolonie', [2,1,0,4,3]],
  ['Urządzić mieszkanie z przydziału', [1,0,4,3,2]]
];
const sections=['The big picture','Your board','Setup','One sample day','Karty kolejki','Tips & history'];
const phases=[
 ['Zajmowanie miejsc w kolejkach','Join the queues','In clockwise order from the starter, place one free pawn at a time at the back of a shop or bazar queue. Repeat until all are placed. Skip this on day one.'],
 ['Dostawa towaru','Make deliveries','The kierownik turns up the day’s delivery cards and moves the indicated goods from trucks to shops. Deliver only what remains.'],
 ['Przepychanki kolejkowe','Play cards','Starting player first, then clockwise. Play and resolve one card or say “pas”. Put a passed hand face down on top of your own deck and sit out the rest of this phase. Stop after at most three rounds.'],
 ['Otwarcie sklepów','Open the shops','Serve the front of every open queue at once, then the next rank. Each buyer goes home with one good. A spekulant sends its good to the bazar and rejoins the same line at the back. Leftovers and unserved pawns stay.'],
 ['Wymiana na bazarze','Trade at the market','Take turns in bazar queue order. Give two goods for one, or one for one when taking the przekupka’s category. Make as many trades as you like, then return home. If you pass, stay or go home.'],
 ['TePeZet','Close for the day','Move used deliveries face down to kosz. Clear Remanent to the used queue cards. Advance the przekupka, doing Sobota if she was on R. Draw up to three, recall any of your pawns you want, then pass the start token clockwise.']
];
const saturday='After Friday, shuffle all deliveries back together. Return used karty kolejki by color. Each player shuffles only those returned cards and puts them underneath their draw pile. Reset the przekupka to B. Now refill hands, recall pawns if you like and pass the start token.';
const cards=[
 ['Pan tu nie stał','Move one of your pawns one place closer to the shop.','Choose your own pawn with someone directly ahead of it.','Red skips past Blue.'],
 ['Matka z dzieckiem na ręku','Take one of your pawns straight to the front of its queue.','Your pawn must actually move. You can’t pick one that is already first.','Red goes from third to first.'],
 ['Krytyka władzy','Send any pawn back exactly two places. You may target yourself or a spekulant.','There must be at least two pawns behind the one you choose.','Blue drops behind two shoppers.'],
 ['Lista społeczna','Reverse a whole shop queue, including the spekulant. The last pawn becomes first.','A one-pawn line cannot change order. Another copy can reverse the line again.','The spekulant takes the lead.'],
 ['Szczęśliwy traf','Move one of your pawns into second place in a different shop queue.','Pick a different shop with a first pawn to stand behind. All five shops count as neighbours.','Red joins another queue in second place.'],
 ['Pomyłka w dostawie','Move one item from a shop to any other shop. It keeps its original category.','The first shop needs stock. You can’t take from a truck or the bazar.','A grocery item ends up at Meble.'],
 ['Zwiększona dostawa','Add one more item from a truck to its matching shop.','That shop must have received a delivery in phase 2 today, and its truck must still have stock.','Two groceries become three.'],
 ['Towar spod lady','Take one good immediately and bring your first pawn home with it, before the shops open.','You need first place at a shop with goods for sale. A closed shop cannot sell.','Red takes a good and goes home.'],
 ['Remanent','Close one shop for the rest of the day. Put this card on the shop until TePeZet.','Choose an open shop with stock. The queue can still change, but nobody buys there today.','The goods stay on the shelf.'],
 ['Kolega w Komitecie Wojewódzkim PZPR','Privately peek at the next two karty dostawy. Put them back face down in the same order.','You can’t peek if the draw pile is empty. Never search the used deliveries.','Only you see the next deliveries.']
];
const counts=[[2,5,6,'3',1],[3,3,8,'3',2],[4,2,9,'1',2],[5,0,11,'–',3]];
const faq=[
 ['Who wins a tie?','The first buyer or trader to finish the list wins immediately. If several finish at the same queue rank, most surplus goods wins. Still tied? It’s a draw.'],
 ['What if all the goods run out?','If every truck and shop is empty, finish the day, including bazar trades. Fewest missing goods wins. Then compare surplus goods. If still tied, it’s a draw.'],
 ['Do I need a particular product?','Any product of the required category counts. Track the symbol on the good, even if Pomyłka w dostawie moved it to another shop.'],
 ['Can I use a card at the bazar?','No. Cards cannot affect the bazar, its goods or its queue. You cannot trade directly with another family either.'],
 ['Which shops are neighbours?','All five. With Szczęśliwy traf or Pomyłka w dostawie, choose any other shop.'],
 ['Can I play at an empty or closed shop?','All five cards that move pawns can still work there. You may affect a line even if you have nobody in it, as long as the card allows that target. Every card must have an effect.'],
 ['Can we undo another card?','Yes. For example, a second Lista społeczna can reverse the line again.'],
 ['What does the spekulant choose?','It takes the shop’s own category first. If only misdelivered goods remain, take the top one. Send it to its matching bazar pile, then move the pawn to the back of the same line.'],
 ['Can the line extend past the A?','Yes. Start at K, keep pawns touching and continue beyond the printed letters as needed. There is no length limit.'],
 ['Can I check the discard piles?','No. Leave used karty kolejki and karty dostawy alone until the reset.'],
 ['What if my deck runs out?','Draw only what you have. No early reshuffle. Used karty kolejki come back on Sobota, beneath the unplayed cards.'],
 ['What happens on Sobota?',saturday+' With two players, reshuffle deliveries only on the second Saturday.']
];
const sources='<p class="sources">Based on the <a target="_blank" rel="noopener noreferrer" href="https://www.trefl.com/media/instruction/0/1/01228_instrukcja.pdf">Trefl Polish rulebook</a> (2020), the cards in this set and the historical essay in the <a target="_blank" rel="noopener noreferrer" href="https://edukacja.ipn.gov.pl/download/210/403725/GBinstrukcja2013podglad.pdf">IPN English booklet</a>. Game by Karol Madaj. This is an unofficial teaching guide.</p>';
