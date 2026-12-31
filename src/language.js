// Both languages travel with the same offline document and use the same bookmark.
const languageKey='kolejka.guide.language';
const requestedLanguage=new URLSearchParams(location.search).get('lang');
let isPL=false;
const tr=(en,pl)=>isPL?pl:en;
function useLanguage(lang){
 isPL=lang==='pl';
 document.documentElement.lang=tr('en','pl');
 try{localStorage.setItem(languageKey,document.documentElement.lang)}catch{}
}
let savedLanguage;
try{savedLanguage=localStorage.getItem(languageKey)}catch{}
useLanguage(['en','pl'].includes(requestedLanguage)?requestedLanguage:savedLanguage);
