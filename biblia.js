const books=[
["Gênesis",50],["Êxodo",40],["Levítico",27],["Números",36],["Deuteronômio",34],["Josué",24],["Juízes",21],["Rute",4],["1 Samuel",31],["2 Samuel",24],["1 Reis",22],["2 Reis",25],["1 Crônicas",29],["2 Crônicas",36],["Esdras",10],["Neemias",13],["Ester",10],["Jó",42],["Salmos",150],["Provérbios",31],["Eclesiastes",12],["Cânticos",8],["Isaías",66],["Jeremias",52],["Lamentações",5],["Ezequiel",48],["Daniel",12],["Oseias",14],["Joel",3],["Amós",9],["Obadias",1],["Jonas",4],["Miqueias",7],["Naum",3],["Habacuque",3],["Sofonias",3],["Ageu",2],["Zacarias",14],["Malaquias",4],["Mateus",28],["Marcos",16],["Lucas",24],["João",21],["Atos",28],["Romanos",16],["1 Coríntios",16],["2 Coríntios",13],["Gálatas",6],["Efésios",6],["Filipenses",4],["Colossenses",4],["1 Tessalonicenses",5],["2 Tessalonicenses",3],["1 Timóteo",6],["2 Timóteo",4],["Tito",3],["Filemom",1],["Hebreus",13],["Tiago",5],["1 Pedro",5],["2 Pedro",3],["1 João",5],["2 João",1],["3 João",1],["Judas",1],["Apocalipse",22]
];
const bookSelect=document.querySelector("#bookSelect");
const chapterSelect=document.querySelector("#chapterSelect");
const verseSelect=document.querySelector("#verseSelect");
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
"Isaías:9":[[6,7]],"Isaías:40":[[28,31]],"Isaías:41":[[10,10]],"Isaías:53":[[4,6]],"Jeremias:29":[[11,13]],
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

// Falas diretas atribuídas a Deus no Antigo Testamento (Clear Bible / FCBH).
const godPassages={
"Daniel:4":[[31,32]],
"Daniel:9":[[22,23]],
"Daniel:10":[[11,14],[20,21]],
"Daniel:12":[[1,4]],
"Gênesis:1":[[3,3],[6,6],[9,9],[11,11],[14,14],[20,20],[22,22],[24,24],[26,26],[28,29]],
"Gênesis:2":[[16,17],[18,18]],
"Gênesis:3":[[9,9],[11,11],[14,19],[22,22]],
"Gênesis:4":[[6,7],[9,12],[15,15]],
"Gênesis:6":[[3,3],[7,7],[13,21]],
"Gênesis:7":[[1,4]],
"Gênesis:8":[[15,17],[21,22]],
"Gênesis:9":[[1,17]],
"Gênesis:11":[[6,7]],
"Gênesis:12":[[1,3],[7,7]],
"Gênesis:13":[[14,17]],
"Gênesis:15":[[1,1],[4,5],[7,7],[9,9],[13,13],[18,18]],
"Gênesis:17":[[1,1],[4,4],[9,9],[15,15],[19,19]],
"Gênesis:18":[[13,13],[15,15],[17,17],[20,20],[26,26],[29,32]],
"Gênesis:19":[[13,17],[21,22]],"Gênesis:20":[[3,3],[6,7]],
"Gênesis:21":[[12,13],[17,18]],
"Gênesis:22":[[1,2],[11,12],[15,18]],
"Gênesis:25":[[23,23]],
"Gênesis:26":[[2,5],[24,25]],
"Gênesis:28":[[13,15]],
"Gênesis:31":[[3,3],[11,13],[24,24]],
"Gênesis:35":[[1,1],[10,11]],
"Gênesis:46":[[2,4]],
"Êxodo:3":[[5,10],[12,12],[14,22]],
"Êxodo:4":[[2,9],[11,12],[14,17],[19,23],[27,27]],
"Êxodo:6":[[1,2],[11,11],[26,26],[29,29]],
"Êxodo:7":[[1,1],[9,9],[14,14],[19,19],[26,26]],
"Êxodo:8":[[1,1],[12,12],[16,16]],
"Êxodo:9":[[1,1],[5,5],[8,8],[13,13],[22,22]],
"Êxodo:10":[[1,1],[12,12],[21,21]],
"Êxodo:11":[[1,1],[9,9]],
"Êxodo:12":[[2,2],[43,43]],
"Êxodo:13":[[2,2],[17,17]],
"Êxodo:14":[[2,2],[15,15],[26,26]],
"Êxodo:15":[[26,26]],
"Êxodo:16":[[4,4],[12,12],[28,28]],
"Êxodo:17":[[5,5],[14,14]],
"Êxodo:19":[[3,3],[9,10],[21,21],[24,24]],
"Êxodo:20":[[2,2],[22,22]],
"Êxodo:24":[[1,1],[12,12]],
"Êxodo:25":[[2,2]],
"Êxodo:30":[[12,12],[18,18],[23,23],[34,34]],
"Êxodo:31":[[2,2],[13,13]],
"Êxodo:32":[[7,7],[9,9],[33,33]],
"Êxodo:33":[[1,1],[5,5],[14,14],[17,17],[19,21]],
"Êxodo:34":[[1,1],[6,6],[10,10],[27,27]],
"Êxodo:40":[[2,2]],
"Levítico:1":[[2,2]],
"Levítico:4":[[2,2]],
"Levítico:5":[[15,15],[21,21]],
"Levítico:6":[[2,2],[13,13],[18,18]],
"Levítico:7":[[23,23],[29,29]],
"Levítico:8":[[2,2]],
"Levítico:10":[[9,9]],
"Levítico:11":[[2,2]],
"Levítico:12":[[2,2]],
"Levítico:13":[[2,2]],
"Levítico:14":[[2,2],[34,34]],
"Levítico:15":[[2,2]],
"Levítico:16":[[2,2]],
"Levítico:17":[[2,2]],
"Levítico:18":[[2,2]],
"Levítico:19":[[2,2]],
"Levítico:20":[[2,2]],
"Levítico:21":[[1,1],[17,17]],
"Levítico:22":[[2,2],[18,18],[27,27]],
"Levítico:23":[[2,2],[10,10],[24,24],[27,27],[34,34]],
"Levítico:24":[[2,2],[14,14]],
"Levítico:25":[[2,2]],
"Levítico:27":[[2,2]],
"Números:1":[[2,2],[49,49]],
"Números:2":[[2,2]],
"Números:3":[[6,6],[12,12],[15,15],[40,40],[45,45]],
"Números:4":[[2,2],[18,18],[22,22]],
"Números:5":[[2,2],[6,6],[12,12],[20,23]],
"Números:6":[[2,2],[23,23]],
"Números:7":[[5,5],[11,11]],
"Números:8":[[2,2],[6,6],[24,24]],
"Números:9":[[2,2],[10,10]],
"Números:10":[[2,2]],
"Números:11":[[16,16],[23,23]],
"Números:12":[[4,4],[6,6],[14,14]],
"Números:13":[[2,2]],
"Números:14":[[11,11],[20,20],[27,27]],
"Números:15":[[2,2],[18,18],[35,35],[38,38]],
"Números:16":[[21,21],[24,24]],
"Números:17":[[2,2],[10,10],[17,17],[25,25]],
"Números:18":[[1,1],[8,8],[20,20],[26,26]],
"Números:19":[[2,2]],
"Números:20":[[8,8],[12,12],[24,24]],
"Números:21":[[8,8],[16,16],[34,34]],
"Números:22":[[9,9],[12,12],[20,20]],
"Números:23":[[5,5],[16,16]],
"Números:25":[[4,4],[11,11],[17,17]],
"Números:26":[[2,2],[53,53]],
"Números:27":[[7,7],[12,12],[18,18]],
"Números:28":[[2,2]],
"Números:31":[[2,2],[26,26]],
"Números:33":[[51,51]],
"Números:34":[[2,2],[17,17]],
"Números:35":[[2,2],[10,10]],
"Deuteronômio:3":[[2,2]],
"Deuteronômio:5":[[28,28]],
"Deuteronômio:31":[[14,14],[16,16],[23,23]],
"Deuteronômio:32":[[20,20],[34,34],[37,37],[49,49]],
"Deuteronômio:34":[[4,4]],
"Josué:1":[[2,2]],
"Josué:3":[[7,7]],
"Josué:4":[[2,2],[16,16]],
"Josué:5":[[2,2],[9,9]],
"Josué:6":[[2,2]],
"Josué:7":[[10,10]],
"Josué:8":[[1,1],[18,18]],
"Josué:10":[[8,8]],
"Josué:11":[[6,6]],
"Josué:13":[[1,1]],
"Josué:20":[[2,2]],
"Juízes:1":[[2,2]],
"Juízes:2":[[20,20]],
"Juízes:6":[[14,14],[16,16],[18,18],[23,23],[25,25]],
"Juízes:7":[[2,2],[4,5],[7,7],[9,9]],
"Juízes:10":[[11,11]],
"Juízes:20":[[18,18],[23,23],[28,28]],
"1 Samuel:3":[[6,6],[10,11]],
"1 Samuel:8":[[7,7],[22,22]],
"1 Samuel:9":[[16,17]],
"1 Samuel:10":[[22,22]],
"1 Samuel:15":[[11,11]],
"1 Samuel:16":[[1,3],[7,7],[12,12]],
"1 Samuel:23":[[2,2],[4,4],[11,11]],
"2 Samuel:5":[[19,19],[23,23]],
"2 Samuel:7":[[5,5]],
"2 Samuel:21":[[1,1]],
"2 Samuel:24":[[1,1],[12,12],[16,16]],
"1 Reis:3":[[5,5],[11,11]],
"1 Reis:6":[[12,12]],
"1 Reis:9":[[3,3]],
"1 Reis:11":[[2,2],[11,11]],
"1 Reis:12":[[23,23]],
"1 Reis:14":[[5,5]],
"1 Reis:16":[[2,2]],
"1 Reis:17":[[3,3],[9,9]],
"1 Reis:18":[[1,1],[31,31]],
"1 Reis:19":[[9,9],[11,11],[13,13],[15,15]],
"1 Reis:21":[[18,18],[29,29]],
"2 Reis:10":[[30,30]],
"2 Reis:14":[[6,6]],
"2 Reis:15":[[12,12]],
"2 Reis:17":[[12,13],[35,39]],
"2 Reis:20":[[5,5]],
"2 Reis:21":[[4,4],[7,8]],
"2 Reis:23":[[27,27]],
"1 Crônicas:14":[[10,10],[14,14]],
"1 Crônicas:17":[[4,4]],
"1 Crônicas:21":[[10,10],[15,15]],
"2 Crônicas:1":[[7,7],[11,11]],
"2 Crônicas:7":[[12,12]],
"2 Crônicas:11":[[3,3]],
"2 Crônicas:12":[[7,7]],
"2 Crônicas:25":[[4,4]],
"2 Crônicas:33":[[4,4],[7,7]],
"Jó:1":[[7,8],[12,12]],
"Jó:2":[[2,3],[6,6]],
"Jó:38":[[2,41]],
"Jó:39":[[1,30]],
"Jó:40":[[1,2],[7,24]],
"Jó:41":[[1,34]],
"Jó:42":[[7,8]],
"Salmos:2":[[6,9]],
"Salmos:12":[[6,6]],
"Salmos:27":[[8,8]],
"Salmos:35":[[3,3]],
"Salmos:46":[[11,11]],
"Salmos:50":[[5,5],[14,14],[16,23]],
"Salmos:60":[[8,8]],
"Salmos:68":[[23,24]],
"Salmos:75":[[5,5]],
"Salmos:81":[[6,16]],
"Salmos:82":[[2,7]],
"Salmos:95":[[8,11]],
"Salmos:87":[[5,6]],
"Salmos:89":[[4,4],[20,20],[28,28]],
"Salmos:90":[[3,3]],
"Salmos:105":[[11,11],[15,15]],
"Salmos:108":[[8,8]],
"Salmos:110":[[1,1],[4,4]],
"Salmos:132":[[11,11],[14,14]],
"Isaías:1":[[2,3],[11,11],[18,18],[24,26]],
"Isaías:3":[[14,14],[16,16]],
"Isaías:5":[[3,6],[9,10]],
"Isaías:37":[[6,7],[21,29],[33,35]],
"Isaías:6":[[8,9],[11,11]],
"Isaías:7":[[3,3],[8,8],[11,11]],
"Isaías:8":[[1,1],[3,3],[6,6],[13,15]],
"Isaías:10":[[12,12],[24,25]],
"Isaías:14":[[23,25]],
"Isaías:16":[[14,14]],
"Isaías:17":[[1,1]],
"Isaías:18":[[4,4]],
"Isaías:19":[[2,2],[25,25]],
"Isaías:20":[[2,3]],
"Isaías:21":[[6,6],[16,16]],
"Isaías:22":[[14,15]],
"Isaías:23":[[12,12]],
"Isaías:27":[[3,3]],
"Isaías:28":[[10,10],[12,13],[16,16]],
"Isaías:29":[[13,13],[15,15],[22,22]],
"Isaías:30":[[1,1],[7,7],[10,10],[12,12],[15,16],[21,21]],
"Isaías:31":[[4,4],[8,8]],
"Isaías:33":[[10,10]],
"Isaías:38":[[5,6],[8,8]],
"Isaías:40":[[1,2],[25,25]],
"Isaías:41":[[1,1],[6,7],[14,15],[21,21],[25,25],[28,29]],
"Isaías:42":[[1,1],[6,6],[14,14],[17,17],[22,22]],
"Isaías:43":[[10,10],[12,12],[14,14],[18,18]],
"Isaías:44":[[6,8],[21,21],[24,24]],
"Isaías:45":[[2,2],[11,11],[14,14],[18,18]],
"Isaías:46":[[3,3]],
"Isaías:47":[[5,5],[8,9],[11,11]],
"Isaías:48":[[3,3],[15,15],[18,18],[22,22]],
"Isaías:49":[[3,4],[6,9],[15,15],[18,22],[25,25]],
"Isaías:50":[[1,1]],
"Isaías:51":[[1,1],[4,4],[12,12],[22,22]],
"Isaías:52":[[3,5]],
"Isaías:54":[[15,15]],
"Isaías:55":[[1,1],[8,9],[13,13]],
"Isaías:56":[[1,1],[4,4],[8,8]],
"Isaías:57":[[3,3],[15,15],[19,19],[21,21]],
"Isaías:58":[[4,4],[10,10]],
"Isaías:59":[[21,21]],
"Isaías:60":[[7,7],[21,21]],
"Isaías:62":[[8,8],[11,11]],
"Isaías:63":[[3,6],[8,8]],
"Isaías:65":[[1,1],[7,8],[13,13]],
"Isaías:66":[[1,2],[5,5],[12,12],[17,18],[20,20],[22,22],[24,24]],
"Jeremias:1":[[5,5],[7,9],[11,15]],
"Jeremias:2":[[2,2],[5,5],[7,7],[9,9],[13,13],[20,20],[23,24],[28,28],[30,30],[32,32],[36,36]],
"Jeremias:3":[[1,2],[6,6],[11,11],[14,14],[16,16],[18,18],[20,20]],
"Jeremias:4":[[1,1],[3,3],[5,6],[9,9],[11,11],[16,16],[18,18],[22,22],[27,27]],
"Jeremias:5":[[1,1],[7,7],[9,9],[14,15],[17,18],[20,20],[22,22],[25,25],[29,29]],
"Jeremias:6":[[2,2],[6,6],[9,9],[11,11],[13,18],[21,22],[27,27],[30,30]],
"Jeremias:7":[[2,2],[5,5],[11,11],[19,21],[32,32],[34,34]],
"Jeremias:8":[[1,1],[3,4],[6,6],[11,12],[17,17]],
"Jeremias:9":[[4,6],[8,8],[10,10],[12,12],[14,14],[16,16],[22,22],[24,24]],
"Jeremias:10":[[2,2],[4,5]],
"Jeremias:11":[[2,2],[5,6],[9,9],[11,11],[21,22]],
"Jeremias:12":[[5,5],[14,14]],
"Jeremias:13":[[1,1],[4,4],[6,6],[9,9],[13,14],[24,25]],
"Jeremias:14":[[3,3],[10,11],[14,17]],
"Jeremias:15":[[1,1],[3,3],[6,6],[11,14],[19,21]],
"Jeremias:16":[[2,2],[4,9],[11,16]],
"Jeremias:17":[[2,8],[19,19]],
"Jeremias:18":[[2,2],[6,6]],
"Jeremias:19":[[1,1],[4,6]],
"Jeremias:20":[[5,6]],
"Jeremias:21":[[5,6],[9,9]],
"Jeremias:22":[[1,1],[4,5],[7,9],[11,11],[13,14],[18,24],[30,30]],
"Jeremias:23":[[2,3],[5,5],[7,8],[11,16],[21,26],[29,36],[38,39]],
"Jeremias:24":[[3,3],[5,5]],
"Jeremias:25":[[7,7],[15,15],[27,27]],
"Jeremias:26":[[2,2]],
"Jeremias:27":[[3,3],[5,11],[14,14],[22,22]],
"Jeremias:28":[[13,15]],
"Jeremias:29":[[31,32]],
"Jeremias:30":[[2,3],[5,22]],
"Jeremias:31":[[1,3],[6,9],[13,17],[24,25],[27,27],[29,31],[33,34],[36,38],[40,40]],
"Jeremias:32":[[7,7],[27,28],[30,31],[37,42],[44,44]],
"Jeremias:33":[[3,3],[6,12],[16,17],[20,20],[22,22],[24,25]],
"Jeremias:34":[[4,4],[14,17],[19,22]],
"Jeremias:35":[[2,2],[14,17]],
"Jeremias:36":[[2,2],[28,28],[30,30]],
"Jeremias:37":[[8,8],[10,10]],
"Jeremias:38":[[3,3],[18,18]],
"Jeremias:39":[[16,17]],
"Jeremias:42":[[7,14],[16,17],[18,22]],
"Jeremias:43":[[8,13]],
"Jeremias:44":[[3,7],[9,11],[13,14],[24,30]],
"Jeremias:45":[[3,5]],
"Jeremias:46":[[3,5],[14,14],[20,23],[25,25],[27,28]],
"Jeremias:47":[[2,2]],
"Jeremias:48":[[1,1],[3,3],[12,12],[15,16],[18,18],[20,20],[26,26],[35,35],[39,40],[44,45]],
"Jeremias:49":[[1,3],[5,5],[7,7],[12,15],[17,18],[23,23],[27,28],[30,31],[33,33],[36,37],[39,39]],
"Jeremias:50":[[2,4],[6,21],[23,24],[30,31],[33,33],[35,35],[37,40],[42,44]],
"Jeremias:51":[[1,1],[14,14],[20,20],[25,25],[33,33],[35,36],[38,40],[47,47],[52,52],[57,58]],

"Ezequiel:2":[[1,1],[3,3]],
"Ezequiel:3":[[1,1],[3,4],[10,10],[17,21],[22,22],[24,24]],
"Ezequiel:4":[[1,13],[15,16]],
"Ezequiel:5":[[11,11]],
"Ezequiel:6":[[2,2],[4,11],[13,14]],
"Ezequiel:7":[[2,3],[13,13],[15,15],[19,20]],
"Ezequiel:8":[[18,18]],
"Ezequiel:9":[[4,5],[7,7],[9,9]],
"Ezequiel:10":[[2,2],[6,6]],
"Ezequiel:11":[[2,7],[15,15]],
"Ezequiel:12":[[2,2],[9,13],[18,18],[20,20],[22,22],[24,25],[27,28]],
"Ezequiel:13":[[2,2],[4,12],[14,17],[19,20],[22,23]],
"Ezequiel:14":[[3,3],[5,11],[13,13],[15,16],[18,18],[20,21]],
"Ezequiel:15":[[2,2]],
"Ezequiel:16":[[2,2],[4,8],[10,14],[16,19],[21,23],[25,30],[32,34],[36,36],[38,43],[45,48],[50,59],[61,63]],
"Ezequiel:17":[[2,2],[4,4],[10,10],[12,16]],
"Ezequiel:18":[[2,3],[10,10],[20,20],[23,23],[26,26],[30,30],[32,32]],
"Ezequiel:19":[[3,13]],
"Ezequiel:20":[[3,3],[5,5],[7,7],[9,12],[14,17],[19,20],[22,22],[24,27],[29,30],[33,33],[35,36],[38,39],[42,44]],
"Ezequiel:21":[[2,2],[4,4],[7,7],[10,11],[14,19],[24,24],[31,31],[33,37]],
"Ezequiel:22":[[2,2],[4,12],[18,18],[21,22],[24,31]],
"Ezequiel:23":[[2,2],[24,28],[30,32],[34,34],[36,36]],
"Ezequiel:24":[[2,2],[4,14],[16,16],[22,25]],
"Ezequiel:25":[[2,2],[4,6],[9,12]],
"Ezequiel:26":[[2,3],[5,5],[7,21]],
"Ezequiel:27":[[2,2],[4,36]],
"Ezequiel:28":[[2,5],[7,10],[12,19],[21,21],[23,24],[26,26]],
"Ezequiel:29":[[2,2],[4,7],[9,12],[14,16],[18,19],[21,21]],
"Ezequiel:30":[[2,6],[8,9],[11,12],[14,19],[21,22],[24,26]],
"Ezequiel:31":[[2,9],[11,14],[16,18]],
"Ezequiel:32":[[2,3],[5,8],[11,11],[13,14],[16,16],[18,18],[20,32]],
"Ezequiel:33":[[2,9],[11,13],[18,18],[24,30]],
"Ezequiel:34":[[2,6],[8,8],[10,10],[13,15],[19,19],[21,30]],
"Ezequiel:35":[[2,2],[4,6],[8,13],[15,15]],
"Ezequiel:36":[[1,1],[3,7],[10,12],[14,14],[17,17],[23,23],[25,33],[35,36],[38,38]],
"Ezequiel:37":[[3,4],[6,6],[9,9],[11,13],[17,17],[19,20],[22,28]],
"Ezequiel:38":[[2,2],[4,9],[11,11],[13,16],[18,18],[21,21],[23,23]],
"Ezequiel:39":[[1,5],[7,8],[10,10],[12,15],[17,18],[25,25],[27,29]],
"Ezequiel:43":[[7,7],[18,27]],
"Ezequiel:44":[[2,2],[5,5],[7,8],[10,12],[14,15],[17,28]],
"Ezequiel:45":[[9,9],[16,16],[18,18],[20,25]],
"Ezequiel:46":[[1,18]],
"Ezequiel:47":[[13,13],[15,23]],
"Ezequiel:48":[[1,8],[10,10],[12,12],[14,15],[18,28],[30,34]],
"Oseias:1":[[2,2],[4,4],[6,6],[9,9]],
"Oseias:2":[[3,3],[18,18]],
"Oseias:3":[[1,1]],
"Oseias:4":[[1,3],[6,6],[9,10]],
"Oseias:5":[[1,7],[9,15]],
"Oseias:6":[[4,6]],
"Oseias:7":[[1,2],[10,13]],
"Oseias:8":[[1,4],[7,8],[13,14]],
"Oseias:9":[[1,3],[6,9],[15,17]],
"Oseias:10":[[9,10],[12,15]],
"Oseias:11":[[1,11]],
"Oseias:12":[[9,10],[14,14]],
"Oseias:13":[[4,11],[14,14]],
"Oseias:14":[[4,8]],
"Joel:2":[[12,14],[19,27],[28,32]],
"Joel:3":[[1,21]],
"Amós:1":[[4,6],[8,9],[11,15]],
"Amós:2":[[1,1],[3,4],[6,13]],
"Amós:3":[[2,2],[9,12],[14,15]],
"Amós:4":[[2,2],[4,12]],
"Amós:5":[[3,4],[16,17],[21,27]],
"Amós:6":[[8,8]],
"Amós:7":[[3,3],[6,6],[8,9]],
"Amós:8":[[2,3],[7,9],[11,11],[13,14]],
"Amós:9":[[1,1],[7,7],[9,13],[15,15]],
"Obadias:1":[[2,2],[4,5],[8,18]],
"Jonas:1":[[2,2]],
"Jonas:3":[[2,2]],
"Jonas:4":[[4,4],[9,11]],
"Miqueias:2":[[11,11]],
"Miqueias:4":[[6,6]],
"Miqueias:5":[[9,9],[11,14]],
"Miqueias:6":[[1,1],[3,5],[9,9]],
"Naum:1":[[12,12],[14,14]],
"Naum:2":[[14,14]],
"Naum:3":[[5,5]],
"Habacuque:1":[[5,5]],
"Habacuque:2":[[2,2],[6,6],[20,20]],
"Sofonias:1":[[2,6],[10,11],[13,13]],
"Sofonias:3":[[6,6],[8,8],[16,20]],
"Ageu:1":[[4,5],[7,7],[9,9],[11,11]],
"Ageu:2":[[2,2],[6,6],[11,11],[14,17],[19,19],[21,23]],
"Zacarias:1":[[3,4],[6,6]],
"Zacarias:2":[[4,4],[9,10]],
"Zacarias:4":[[7,7]],
"Zacarias:6":[[10,10]],
"Zacarias:7":[[6,6],[9,9],[11,11]],
"Zacarias:8":[[2,4],[6,7],[9,9],[11,14],[16,17],[19,20],[22,23]],
"Zacarias:11":[[4,6],[13,13],[15,15]],
"Zacarias:12":[[2,4],[6,6],[9,10]],
"Zacarias:13":[[1,2],[4,8]],
"Malaquias:1":[[2,8],[10,10],[12,14]],
"Malaquias:2":[[2,2],[5,5],[9,9],[16,16]],
"Malaquias:3":[[1,1],[5,10],[12,14],[17,17]],
"Malaquias:4":[[1,6]]
};
function isGodVerse(bookName,chapter,verse){const ranges=godPassages[bookName+":"+chapter]||[];return ranges.some(([start,end])=>verse>=start&&verse<=end);}
function chapterUrl(bookIndex,chapter){return "https://api.getbible.net/v2/livre/"+bookIndex+"/"+chapter+".json";}
async function getChapterData(bookIndex,chapter,signal){const key=bookIndex+":"+chapter;if(chapterCache.has(key))return chapterCache.get(key);const response=await fetch(chapterUrl(bookIndex,chapter),signal?{signal}:{});if(!response.ok)throw new Error("Não foi possível consultar o capítulo (HTTP "+response.status+").");const data=await response.json();if(!data||!Array.isArray(data.verses)||data.verses.length===0)throw new Error("A fonte não retornou os versículos deste capítulo.");chapterCache.set(key,data);if(chapterCache.size>8)chapterCache.delete(chapterCache.keys().next().value);return data;}
function preloadAdjacentChapters(bookIndex,chapter){const adjacent=[];if(chapter<books[bookIndex-1][1])adjacent.push([bookIndex,chapter+1]);else if(bookIndex<books.length)adjacent.push([bookIndex+1,1]);if(chapter>1)adjacent.push([bookIndex,chapter-1]);else if(bookIndex>1)adjacent.push([bookIndex-1,books[bookIndex-2][1]]);adjacent.forEach(([book,number])=>{const key=book+":"+number;if(!chapterCache.has(key))getChapterData(book,number).catch(()=>{});});}
books.forEach(([name])=>{const option=document.createElement("option");option.value=name;option.textContent=name;bookSelect.append(option);});
function updateChapters(){
 const selected=books.find(([name])=>name===bookSelect.value);
 chapterSelect.replaceChildren();
 for(let i=1;i<=selected[1];i++){const option=document.createElement("option");option.value=String(i);option.textContent=String(i);chapterSelect.append(option);}
 if(incomingReferencePending){
  chapterSelect.value=String(incomingChapter);
 }else if(restoringProgress){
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
   if(isGodVerse(bookSelect.value,chapter,verseNumber))classes.push("god-verse");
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
  applyVersePersonalization();
  verseSelect.replaceChildren();
  const versePlaceholder=document.createElement("option");versePlaceholder.value="";versePlaceholder.textContent="Escolha o versículo";verseSelect.append(versePlaceholder);
  data.verses.forEach(item=>{const option=document.createElement("option");option.value=String(item.verse);option.textContent=String(item.verse);verseSelect.append(option);});
  observeReadingProgress();
  readingStatus.textContent=data.verses.length+" versículos carregados.";
  if(restoringProgress){
   const saved=readBibleProgress();
   const targetVerse=incomingReferencePending?incomingVerse:(saved&&saved.book===bookSelect.value&&Number(saved.chapter)===chapter?Number(saved.verse)||1:1);
   verseSelect.value=String(targetVerse);
   requestAnimationFrame(()=>restoreVersePosition(targetVerse));
   if(incomingReferencePending){saveBibleProgress(bookSelect.value,chapter,targetVerse);incomingReferencePending=false;}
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
verseSelect.addEventListener("change",()=>{
 const verse=Number(verseSelect.value);
 if(verse>0){saveBibleProgress(bookSelect.value,Number(chapterSelect.value),verse);restoreVersePosition(verse);}
});
const incomingBibleParams=new URLSearchParams(location.search);
const incomingBook=incomingBibleParams.get("book");
const incomingChapter=Number(incomingBibleParams.get("chapter"));
const incomingVerse=Number(incomingBibleParams.get("verse"))||1;
let incomingReferencePending=false;
const incomingBookData=books.find(([name])=>name===incomingBook);
if(incomingBookData&&Number.isInteger(incomingChapter)&&incomingChapter>=1&&incomingChapter<=incomingBookData[1]){
 bookSelect.value=incomingBook;
 restoringProgress=true;
 incomingReferencePending=true;
 chapterSelect.replaceChildren();
 for(let i=1;i<=incomingBookData[1];i++){const option=document.createElement("option");option.value=String(i);option.textContent=String(i);chapterSelect.append(option);}
 chapterSelect.value=String(incomingChapter);
}
const savedProgress=readBibleProgress();
if(!incomingReferencePending&&savedProgress&&books.some(([name])=>name===savedProgress.book)){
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

const returnLink=document.getElementById("returnToOutline");
if(returnLink){
 const params=new URLSearchParams(location.search);
 const returnUrl=params.get("return"),outline=params.get("outline"),source=params.get("source");
 let stored=null;try{stored=JSON.parse(sessionStorage.getItem(source==="content"?"cp-bible-return":"cp-outline-return")||"null");}catch{}
 if(returnUrl&&stored){
  returnLink.hidden=false;
  if(source==="content")returnLink.textContent="← Voltar ao conteúdo";
  returnLink.addEventListener("click",event=>{
   event.preventDefault();
   const destination=new URL(returnUrl,location.href);
   if(outline)destination.hash=outline;
   try{
    if(source==="content"){sessionStorage.setItem("cp-bible-scroll",String(stored.scrollY||0));sessionStorage.removeItem("cp-bible-return");}
    else{sessionStorage.setItem("cp-outline-scroll",String(stored.scrollY||0));sessionStorage.removeItem("cp-outline-return");}
   }catch{}
   location.href=destination.href;
  });
 }
}

/* Ferramentas pessoais por versículo: copiar, anotar, destacar e compartilhar. */
const VERSE_TOOLS_KEY="conhecendo-palavra-verse-tools-v1";
function readVerseTools(){try{return JSON.parse(localStorage.getItem(VERSE_TOOLS_KEY)||"{}");}catch{return {};}}
function writeVerseTools(data){try{localStorage.setItem(VERSE_TOOLS_KEY,JSON.stringify(data));return true;}catch{return false;}}
function verseToolId(verse){return bookSelect.value+"|"+Number(chapterSelect.value)+"|"+Number(verse);}
function verseToolText(paragraph){return paragraph.querySelector("span")?.textContent?.trim()||"";}
function applyVersePersonalization(){
 const saved=readVerseTools();
 verseList.querySelectorAll(".bible-verse").forEach(paragraph=>{
  const data=saved[verseToolId(paragraph.dataset.verse)]||{};
  paragraph.classList.toggle("personal-highlight-yellow",data.color==="yellow");
  paragraph.classList.toggle("personal-highlight-blue",data.color==="blue");
  paragraph.classList.toggle("personal-highlight-green",data.color==="green");
  paragraph.classList.toggle("personal-highlight-pink",data.color==="pink");
  paragraph.classList.toggle("has-personal-note",Boolean(data.note));
  paragraph.title=data.note?"Você tem uma observação salva neste versículo. Toque para abrir as opções.":"Toque para copiar, anotar, destacar ou compartilhar.";
 });
}
function showVerseTools(paragraph){
 document.querySelector("#verseToolsPanel")?.remove();
 const verse=Number(paragraph.dataset.verse),id=verseToolId(verse),saved=readVerseTools(),entry=saved[id]||{};
 const panel=document.createElement("section");panel.id="verseToolsPanel";panel.className="verse-tools-panel";panel.setAttribute("aria-label","Opções do versículo");
 const heading=document.createElement("strong");heading.textContent=bookSelect.value+" "+chapterSelect.value+":"+verse;panel.append(heading);
 const actions=document.createElement("div");actions.className="verse-tools-actions";
 function action(label,fn){const button=document.createElement("button");button.type="button";button.textContent=label;button.addEventListener("click",fn);actions.append(button);}
 const fullText=bookSelect.value+" "+chapterSelect.value+":"+verse+" — "+verseToolText(paragraph);
 action("Copiar texto",async()=>{try{await navigator.clipboard.writeText(fullText);status("Versículo copiado.");}catch{const field=document.createElement("textarea");field.value=fullText;panel.append(field);field.select();try{document.execCommand("copy");status("Versículo copiado.");}catch{status("Não foi possível copiar automaticamente.");}field.remove();}});
 action("Compartilhar",async()=>{try{if(navigator.share)await navigator.share({title:"Conhecendo a Palavra",text:fullText});else{await navigator.clipboard.writeText(fullText);status("Texto copiado para compartilhar.");}}catch(error){if(error.name!=="AbortError")status("Não foi possível compartilhar.");}});
 action(entry.note?"Editar observação":"Adicionar observação",()=>showNoteEditor(panel,id,entry.note||""));
 action("Remover destaque",()=>{const all=readVerseTools();if(all[id])delete all[id].color;if(all[id]&&!all[id].note)delete all[id];writeVerseTools(all);applyVersePersonalization();showVerseTools(paragraph);});
 const colors=document.createElement("div");colors.className="verse-highlight-colors";const colorLabel=document.createElement("span");colorLabel.textContent="Destacar:";colors.append(colorLabel);
 [["yellow","Amarelo"],["blue","Azul"],["green","Verde"],["pink","Rosa"]].forEach(([value,label])=>{const button=document.createElement("button");button.type="button";button.textContent=label;button.setAttribute("aria-label","Destacar de "+label.toLowerCase());button.addEventListener("click",()=>{const all=readVerseTools();all[id]={...(all[id]||{}),color:value};writeVerseTools(all);applyVersePersonalization();showVerseTools(paragraph);});colors.append(button);});
 panel.append(actions,colors);
 if(entry.note){const note=document.createElement("p");note.className="verse-saved-note";note.textContent="Sua observação: "+entry.note;panel.append(note);}
 const close=document.createElement("button");close.type="button";close.className="verse-tools-close";close.textContent="Fechar";close.addEventListener("click",()=>panel.remove());panel.append(close);
 paragraph.insertAdjacentElement("afterend",panel);
}
function showNoteEditor(panel,id,note){
 panel.querySelector(".verse-note-editor")?.remove();
 const editor=document.createElement("div");editor.className="verse-note-editor";
 const label=document.createElement("label");label.textContent="Sua observação";label.htmlFor="versePersonalNote";
 const textarea=document.createElement("textarea");textarea.id="versePersonalNote";textarea.rows=3;textarea.maxLength=3000;textarea.placeholder="Escreva aqui o que você aprendeu ou deseja lembrar...";textarea.value=note;
 const save=document.createElement("button");save.type="button";save.textContent="Salvar observação";save.addEventListener("click",()=>{const all=readVerseTools();all[id]={...(all[id]||{}),note:textarea.value.trim()};if(!all[id].note&&!all[id].color)delete all[id];if(!writeVerseTools(all)){status("Não foi possível salvar. Verifique o espaço disponível no dispositivo.");return;}applyVersePersonalization();const p=verseList.querySelector('[data-verse="'+id.split("|").pop()+'"]');if(p)showVerseTools(p);});
 const remove=document.createElement("button");remove.type="button";remove.textContent="Excluir observação";remove.addEventListener("click",()=>{const all=readVerseTools();if(all[id])delete all[id].note;if(all[id]&&!all[id].color)delete all[id];writeVerseTools(all);applyVersePersonalization();const p=verseList.querySelector('[data-verse="'+id.split("|").pop()+'"]');if(p)showVerseTools(p);});
 editor.append(label,textarea,save,remove);panel.append(editor);textarea.focus();
}
function status(message){readingStatus.textContent=message;}
verseList.addEventListener("click",event=>{const paragraph=event.target.closest(".bible-verse");if(!paragraph)return;showVerseTools(paragraph);});
