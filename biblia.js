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
const famousPassages={"Salmos:23":[[1,6]],"João:3":[[16,16]],"Filipenses:4":[[13,13]],"Romanos:8":[[28,28]]};
function isFamousVerse(bookName,chapter,verse){const ranges=famousPassages[bookName+":"+chapter]||[];return ranges.some(([start,end])=>verse>=start&&verse<=end);}
function chapterUrl(bookIndex,chapter){return "https://api.getbible.net/v2/livre/"+bookIndex+"/"+chapter+".json";}
async function getChapterData(bookIndex,chapter,signal){const key=bookIndex+":"+chapter;if(chapterCache.has(key))return chapterCache.get(key);const response=await fetch(chapterUrl(bookIndex,chapter),signal?{signal}:{});if(!response.ok)throw new Error("Não foi possível consultar o capítulo (HTTP "+response.status+").");const data=await response.json();if(!data||!Array.isArray(data.verses)||data.verses.length===0)throw new Error("A fonte não retornou os versículos deste capítulo.");chapterCache.set(key,data);if(chapterCache.size>8)chapterCache.delete(chapterCache.keys().next().value);return data;}
function preloadAdjacentChapters(bookIndex,chapter){const adjacent=[];if(chapter<books[bookIndex-1][1])adjacent.push([bookIndex,chapter+1]);else if(bookIndex<books.length)adjacent.push([bookIndex+1,1]);if(chapter>1)adjacent.push([bookIndex,chapter-1]);else if(bookIndex>1)adjacent.push([bookIndex-1,books[bookIndex-2][1]]);adjacent.forEach(([book,number])=>{const key=book+":"+number;if(!chapterCache.has(key))getChapterData(book,number).catch(()=>{});});}
books.forEach(([name])=>{const option=document.createElement("option");option.value=name;option.textContent=name;bookSelect.append(option);});
function updateChapters(){
 const selected=books.find(([name])=>name===bookSelect.value);
 chapterSelect.replaceChildren();
 for(let i=1;i<=selected[1];i++){const option=document.createElement("option");option.value=String(i);option.textContent=String(i);chapterSelect.append(option);}
 loadChapter();
}
function updateReference(){const text=bookSelect.value+" "+chapterSelect.value;title.textContent=text;reference.textContent=text;updateChapterButtons();}
function updateChapterButtons(){const bookIndex=books.findIndex(([name])=>name===bookSelect.value);const chapter=Number(chapterSelect.value);const atFirst=bookIndex===0&&chapter===1;const atLast=bookIndex===books.length-1&&chapter===books[bookIndex][1];[previousChapterButton,previousChapterBottom].forEach(button=>button.disabled=atFirst);[nextChapterButton,nextChapterBottom].forEach(button=>button.disabled=atLast);}
function moveChapter(direction){const bookIndex=books.findIndex(([name])=>name===bookSelect.value);const currentChapter=Number(chapterSelect.value);let nextBookIndex=bookIndex;let nextChapter=currentChapter+direction;if(nextChapter<1){if(bookIndex===0)return;nextBookIndex=bookIndex-1;nextChapter=books[nextBookIndex][1];}else if(nextChapter>books[bookIndex][1]){if(bookIndex===books.length-1)return;nextBookIndex=bookIndex+1;nextChapter=1;}if(nextBookIndex!==bookIndex){bookSelect.value=books[nextBookIndex][0];const selected=books[nextBookIndex];chapterSelect.replaceChildren();for(let i=1;i<=selected[1];i++){const option=document.createElement("option");option.value=String(i);option.textContent=String(i);chapterSelect.append(option);}}chapterSelect.value=String(nextChapter);loadChapter().then(()=>{setTimeout(()=>{const panel=document.querySelector(".reading-panel");const header=document.querySelector(".topbar");if(!panel)return;const headerHeight=header?header.getBoundingClientRect().height:0;const target=Math.max(0,window.pageYOffset+panel.getBoundingClientRect().top-headerHeight-12);window.scrollTo({top:target,behavior:"smooth"});},120);});}
document.addEventListener("click",event=>{const button=event.target.closest("#previousChapter, #nextChapter, #previousChapterBottom, #nextChapterBottom");if(!button||button.disabled)return;const direction=(button.id==="previousChapter"||button.id==="previousChapterBottom")?-1:1;moveChapter(direction);});
async function loadChapter(){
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
   paragraph.className="bible-verse"+(isFamousVerse(bookSelect.value,chapter,Number(item.verse))?" famous-verse":"");
   const number=document.createElement("sup");
   number.className="verse-number";
   number.textContent=String(item.verse??"");
   const text=document.createElement("span");
   text.textContent=String(item.text??"");
   paragraph.append(number,document.createTextNode(" "),text);
   fragment.append(paragraph);
  });
  verseList.append(fragment);
  readingStatus.textContent=data.verses.length+" versículos carregados.";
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
bookSelect.addEventListener("change",updateChapters);
chapterSelect.addEventListener("change",loadChapter);
updateChapters();
