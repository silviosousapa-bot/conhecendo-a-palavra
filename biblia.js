const books=[
["Gênesis",50],["Êxodo",40],["Levítico",27],["Números",36],["Deuteronômio",34],["Josué",24],["Juízes",21],["Rute",4],["1 Samuel",31],["2 Samuel",24],["1 Reis",22],["2 Reis",25],["1 Crônicas",29],["2 Crônicas",36],["Esdras",10],["Neemias",13],["Ester",10],["Jó",42],["Salmos",150],["Provérbios",31],["Eclesiastes",12],["Cânticos",8],["Isaías",66],["Jeremias",52],["Lamentações",5],["Ezequiel",48],["Daniel",12],["Oseias",14],["Joel",3],["Amós",9],["Obadias",1],["Jonas",4],["Miqueias",7],["Naum",3],["Habacuque",3],["Sofonias",3],["Ageu",2],["Zacarias",14],["Malaquias",4],["Mateus",28],["Marcos",16],["Lucas",24],["João",21],["Atos",28],["Romanos",16],["1 Coríntios",16],["2 Coríntios",13],["Gálatas",6],["Efésios",6],["Filipenses",4],["Colossenses",4],["1 Tessalonicenses",5],["2 Tessalonicenses",3],["1 Timóteo",6],["2 Timóteo",4],["Tito",3],["Filemom",1],["Hebreus",13],["Tiago",5],["1 Pedro",5],["2 Pedro",3],["1 João",5],["2 João",1],["3 João",1],["Judas",1],["Apocalipse",22]
];
const bookSelect=document.querySelector("#bookSelect");
const chapterSelect=document.querySelector("#chapterSelect");
const title=document.querySelector("#readingTitle");
const reference=document.querySelector("#referenceText");
const readingStatus=document.querySelector("#readingStatus");
const verseList=document.querySelector("#verseList");
const previousChapterButton=document.querySelector("#previousChapter");
const nextChapterButton=document.querySelector("#nextChapter");
const previousChapterBottom=document.querySelector("#previousChapterBottom");
const nextChapterBottom=document.querySelector("#nextChapterBottom");
let requestNumber=0;
const chapterCache=new Map();
const BIBLE_PROGRESS_KEY="conhecendo-palavra-bible-progress-v1";
let verseObserver=null;
let restoringProgress=false;
function readBibleProgress(){try{return JSON.parse(localStorage.getItem(BIBLE_PROGRESS_KEY)||"null");}catch{return null;}}
function saveBibleProgress(book=bookSelect.value,chapter=Number(chapterSelect.value),verse=1){try{localStorage.setItem(BIBLE_PROGRESS_KEY,JSON.stringify({book,chapter,verse}));}catch{}}
function observeReadingProgress(){
 if(verseObserver)verseObserver.disconnect();
 if(!("IntersectionObserver" in window))return;
 let visible=[];
 verseObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   const n=Number(entry.target.dataset.verse);
   if(entry.isIntersecting){visible=visible.filter(x=>x!==n);visible.push(n);}
   else visible=visible.filter(x=>x!==n);
  });
  if(visible.length&&!restoringProgress)saveBibleProgress(bookSelect.value,Number(chapterSelect.value),Math.min(...visible));
 },{root:null,rootMargin:"-12% 0px -72% 0px",threshold:0});
 verseList.querySelectorAll(".bible-verse").forEach(p=>verseObserver.observe(p));
}
function restoreVersePosition(verse){
 if(!Number.isFinite(verse)||verse<1)return;
 const target=verseList.querySelector('[data-verse="'+verse+'"]');
 if(target)target.scrollIntoView({block:"start",behavior:"auto"});
}
const famousPassages={
"Gênesis:1":[[1,3]],"Gênesis:12":[[1,3]],"Êxodo:3":[[14,15]],"Deuteronômio:6":[[4,9]],"Josué:1":[[8,9]],
"Salmos:1":[[1,6]],"Salmos:19":[[1,4]],"Salmos:23":[[1,6]],"Salmos:27":[[1,4]],"Salmos:34":[[1,8]],"Salmos:37":[[3,5]],"Salmos:46":[[1,3],[10,11]],"Salmos:51":[[10,12]],"Salmos:91":[[1,4],[9,11]],"Salmos:100":[[1,5]],"Salmos:119":[[9,11],[105,105]],"Salmos:121":[[1,8]],"Salmos:139":[[1,6],[13,14]],
"Provérbios:3":[[5,6]],"Provérbios:4":[[23,23]],"Provérbios:16":[[3,3],[9,9]],"Provérbios:18":[[10,10]],"Provérbios:22":[[6,6]],
"Isaías:9":[[6,7]],"Isaías:40":[[28,31]],"Isaías:41":[[10,10]],"Isaías:53":[[4,6]],"Jeremias:29":[[11,13]],"Lamentações:3":[[22,24]],
"Daniel:3":[[16,18]],"Miqueias:6":[[8,8]],"Habacuque:3":[[17,19]],
"Mateus:5":[[3,12]],"Mateus:6":[[9,13],[33,34]],"Mateus:7":[[7,8]],"Mateus:11":[[28,30]],"Mateus:22":[[37,39]],"Mateus:28":[[18,20]],
"Marcos:10":[[27,27]],"Lucas:1":[[37,38]],"Lucas:6":[[31,31]],"Lucas:15":[[4,7],[11,32]],
"João:1":[[1,5],[12,14]],"João:3":[[16,17]],"João:8":[[12,12],[31,32]],"João:10":[[10,11]],"João:11":[[25,26]],"João:14":[[1,6],[27,27]],"João:15":[[5,5]],"João:16":[[33,33]],
"Atos:1":[[8,8]],"Romanos:5":[[1,8]],"Romanos:8":[[1,2],[28,39]],"Romanos:12":[[1,2]],"1 Coríntios:13":[[4,8],[13,13]],"1 Coríntios:16":[[13,14]],"2 Coríntios:5":[[17,21]],"Gálatas:5":[[22,23]],"Efésios:2":[[8,10]],"Efésios:6":[[10,18]],"Filipenses:4":[[6,8],[13,13]],"2 Timóteo:1":[[7,7]],"Hebreus:11":[[1,6]],"Hebreus:12":[[1,2]],"Tiago:1":[[5,5],[19,20]],"1 Pedro:5":[[7,7]],"1 João:1":[[9,9]],"1 João:4":[[7,12],[18,19]],"Apocalipse:21":[[3,4]],"Apocalipse:22":[[12,13]]
};
function isFamousVerse(bookName,chapter,verse){const ranges=famousPassages[bookName+":"+chapter]||[];return ranges.some(([start,end])=>verse>=start&&verse<=end);}
const jesusPassages={
"Mateus:5":[[3,12],[13,16],[17,20],[21,26],[27,30],[31,32],[33,37],[38,42],[43,48]],
"Mateus:6":[[1,4],[5,15],[16,18],[19,24],[25,34]],
"Mateus:7":[[1,6],[7,11],[12,14],[15,20],[21,23],[24,27]],
"Mateus:11":[[25,30]],"Mateus:13":[[3,23]],"Mateus:18":[[1,6],[10,14],[21,35]],"Mateus:22":[[34,40]],"Mateus:24":[[4,14],[29,31],[36,44]],"Mateus:25":[[1,13],[31,46]],"Mateus:28":[[18,20]],
"Marcos:4":[[35,35],[39,40]],"Marcos:10":[[17,25],[27,27],[29,31]],"Marcos:12":[[28,34]],"Marcos:13":[[5,13],[24,37]],
"Lucas:4":[[16,21]],"Lucas:6":[[20,49]],"Lucas:10":[[25,37]],"Lucas:15":[[3,32]],"Lucas:18":[[18,30]],"Lucas:22":[[14,20]],"Lucas:24":[[36,49]],
"João:3":[[3,8],[10,21]],"João:4":[[7,26]],"João:6":[[26,40],[47,58]],"João:8":[[1,12],[31,59]],"João:10":[[1,18]],"João:13":[[7,7],[10,10],[12,17],[31,35]],"João:14":[[1,4],[6,7],[9,21],[23,31]],"João:15":[[1,27]],"João:16":[[1,33]],"João:17":[[1,26]]
};
function isJesusVerse(bookName,chapter,verse){const ranges=jesusPassages[bookName+":"+chapter]||[];return ranges.some(([start,end])=>verse>=start&&verse<=end);}
function chapterUrl(bookIndex,chapter){return "https://api.getbible.net/v2/livre/"+bookIndex+"/"+chapter+".json";}
async function getChapterData(bookIndex,chapter,signal){const key=bookIndex+":"+chapter;if(chapterCache.has(key))return chapterCache.get(key);const response=await fetch(chapterUrl(bookIndex,chapter),signal?{signal}:{});if(!response.ok)throw new Error("Não foi possível consultar o capítulo (HTTP "+response.status+").");const data=await response.json();if(!data||!Array.isArray(data.verses)||data.verses.length===0)throw new Error("A fonte não retornou os versículos deste capítulo.");chapterCache.set(key,data);if(chapterCache.size>8)chapterCache.delete(chapterCache.keys().next().value);return data;}
function preloadAdjacentChapters(bookIndex,chapter){const adjacent=[];if(chapter<books[bookIndex-1][1])adjacent.push([bookIndex,chapter+1]);else if(bookIndex<books.length)adjacent.push([bookIndex+1,1]);if(chapter>1)adjacent.push([bookIndex,chapter-1]);else if(bookIndex>1)adjacent.push([bookIndex-1,books[bookIndex-2][1]]);adjacent.forEach(([book,number])=>{const key=book+":"+number;if(!chapterCache.has(key))getChapterData(book,number).catch(()=>{});});}
books.forEach(([name])=>{const option=document.createElement("option");option.value=name;option.textContent=name;bookSelect.append(option);});
function updateChapters(){
 const selected=books.find(([name])=>name===bookSelect.value);
 chapterSelect.replaceChildren();
 for(let i=1;i<=selected[1];i++){const option=document.createElement("option");option.value=String(i);option.textContent=String(i);chapterSelect.append(option);}
 if(restoringProgress){
  const saved=readBibleProgress();
  if(saved&&saved.book===bookSelect.value&&Number(saved.chapter)>=1&&Number(saved.chapter)<=selected[1]){
   chapterSelect.value=String(saved.chapter);
  }
 }
 loadChapter();
}
function updateReference(){const text=bookSelect.value+" "+chapterSelect.value;title.textContent=text;reference.textContent=text;updateChapterButtons();}
function updateChapterButtons(){const bookIndex=books.findIndex(([name])=>name===bookSelect.value);const chapter=Number(chapterSelect.value);const atFirst=bookIndex===0&&chapter===1;const atLast=bookIndex===books.length-1&&chapter===books[bookIndex][1];[previousChapterButton,previousChapterBottom].forEach(button=>button.disabled=atFirst);[nextChapterButton,nextChapterBottom].forEach(button=>button.disabled=atLast);}
function moveChapter(direction){const bookIndex=books.findIndex(([name])=>name===bookSelect.value);const currentChapter=Number(chapterSelect.value);let nextBookIndex=bookIndex;let nextChapter=currentChapter+direction;if(nextChapter<1){if(bookIndex===0)return;nextBookIndex=bookIndex-1;nextChapter=books[nextBookIndex][1];}else if(nextChapter>books[bookIndex][1]){if(bookIndex===books.length-1)return;nextBookIndex=bookIndex+1;nextChapter=1;}if(nextBookIndex!==bookIndex){bookSelect.value=books[nextBookIndex][0];const selected=books[nextBookIndex];chapterSelect.replaceChildren();for(let i=1;i<=selected[1];i++){const option=document.createElement("option");option.value=String(i);option.textContent=String(i);chapterSelect.append(option);}}chapterSelect.value=String(nextChapter);saveBibleProgress(bookSelect.value,nextChapter,1);loadChapter().then(()=>{setTimeout(()=>{const panel=document.querySelector(".reading-panel");const header=document.querySelector(".topbar");if(!panel)return;const headerHeight=header?header.getBoundingClientRect().height:0;const target=Math.max(0,window.pageYOffset+panel.getBoundingClientRect().top-headerHeight-12);window.scrollTo({top:target,behavior:"smooth"});},120);});}
document.addEventListener("click",event=>{const button=event.target.closest("#previousChapter, #nextChapter, #previousChapterBottom, #nextChapterBottom");if(!button||button.disabled)return;const direction=(button.id==="previousChapter"||button.id==="previousChapterBottom")?-1:1;moveChapter(direction);});
async function loadChapter(){
 if(verseObserver)verseObserver.disconnect();
 const currentRequest=++requestNumber;
 const bookIndex=books.findIndex(([name])=>name===bookSelect.value)+1;
 const chapter=Number(chapterSelect.value);
 updateReference();
 verseList.replaceChildren();
 readingStatus.hidden=false;
 readingStatus.textContent="Carregando "+bookSelect.value+" "+chapter+"...";
 const controller=new AbortController();
 const timeoutId=setTimeout(()=>controller.abort(),12000);
 try{
  const data=await getChapterData(bookIndex,chapter,controller.signal);
  if(currentRequest!==requestNumber)return;
  if(!data||!Array.isArray(data.verses)||data.verses.length===0)throw new Error("A fonte não retornou os versículos deste capítulo.");
  const fragment=document.createDocumentFragment();
  data.verses.forEach(item=>{
   const paragraph=document.createElement("p");
   paragraph.dataset.verse=String(item.verse??"");
   const verseNumber=Number(item.verse);
   const classes=["bible-verse"];
   if(isFamousVerse(bookSelect.value,chapter,verseNumber))classes.push("famous-verse");
   if(isJesusVerse(bookSelect.value,chapter,verseNumber))classes.push("jesus-verse");
   paragraph.className=classes.join(" ");
   const number=document.createElement("sup");
   number.className="verse-number";
   number.textContent=String(item.verse??"");
   const text=document.createElement("span");
   text.textContent=String(item.text??"");
   paragraph.append(number,document.createTextNode(" "),text);
   fragment.append(paragraph);
  });
  verseList.append(fragment);
  observeReadingProgress();
  readingStatus.textContent=data.verses.length+" versículos carregados.";
  if(restoringProgress){
   const saved=readBibleProgress();
   if(saved&&saved.book===bookSelect.value&&Number(saved.chapter)===chapter){
    requestAnimationFrame(()=>restoreVersePosition(Number(saved.verse)||1));
   }
   restoringProgress=false;
  }
  preloadAdjacentChapters(bookIndex,chapter);
 }catch(error){
  if(currentRequest!==requestNumber)return;
  const detail=error&&error.name==="AbortError"?"A fonte demorou mais de 12 segundos para responder.":(error&&error.message?error.message:"erro desconhecido");
  readingStatus.textContent="Não foi possível carregar o capítulo. Detalhe técnico: "+detail+" Verifique sua conexão e tente novamente.";
  const retry=document.createElement("button");
  retry.type="button";
  retry.className="reading-retry";
  retry.textContent="Tentar novamente";
  retry.addEventListener("click",loadChapter);
  readingStatus.append(document.createTextNode(" "),retry);
 }finally{
  clearTimeout(timeoutId);
 }
}
bookSelect.addEventListener("change",()=>{
 saveBibleProgress(bookSelect.value,1,1);
 updateChapters();
});
chapterSelect.addEventListener("change",()=>{
 saveBibleProgress(bookSelect.value,Number(chapterSelect.value),1);
 loadChapter();
});
const savedProgress=readBibleProgress();
if(savedProgress&&books.some(([name])=>name===savedProgress.book)){
 bookSelect.value=savedProgress.book;
 const savedBook=books.find(([name])=>name===savedProgress.book);
 if(Number.isInteger(Number(savedProgress.chapter))&&Number(savedProgress.chapter)>=1&&Number(savedProgress.chapter)<=savedBook[1]){
  restoringProgress=true;
  chapterSelect.replaceChildren();
  for(let i=1;i<=savedBook[1];i++){const option=document.createElement("option");option.value=String(i);option.textContent=String(i);chapterSelect.append(option);}
  chapterSelect.value=String(savedProgress.chapter);
 }
}
updateChapters();
