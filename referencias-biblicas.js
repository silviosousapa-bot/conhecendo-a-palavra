(function(){
"use strict";
const books=[["Gênesis",50],["Êxodo",40],["Levítico",27],["Números",36],["Deuteronômio",34],["Josué",24],["Juízes",21],["Rute",4],["1 Samuel",31],["2 Samuel",24],["1 Reis",22],["2 Reis",25],["1 Crônicas",29],["2 Crônicas",36],["Esdras",10],["Neemias",13],["Ester",10],["Jó",42],["Salmos",150],["Provérbios",31],["Eclesiastes",12],["Cânticos",8],["Isaías",66],["Jeremias",52],["Lamentações",5],["Ezequiel",48],["Daniel",12],["Oseias",14],["Joel",3],["Amós",9],["Obadias",1],["Jonas",4],["Miqueias",7],["Naum",3],["Habacuque",3],["Sofonias",3],["Ageu",2],["Zacarias",14],["Malaquias",4],["Mateus",28],["Marcos",16],["Lucas",24],["João",21],["Atos",28],["Romanos",16],["1 Coríntios",16],["2 Coríntios",13],["Gálatas",6],["Efésios",6],["Filipenses",4],["Colossenses",4],["1 Tessalonicenses",5],["2 Tessalonicenses",3],["1 Timóteo",6],["2 Timóteo",4],["Tito",3],["Filemom",1],["Hebreus",13],["Tiago",5],["1 Pedro",5],["2 Pedro",3],["1 João",5],["2 João",1],["3 João",1],["Judas",1],["Apocalipse",22]];
const escaped=books.map(x=>x[0]).sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("|");
const pattern=new RegExp("(^|[^A-Za-zÀ-ÿ])("+escaped+")\\s+(\\d{1,3})(?::(\\d{1,3})(?:\\s*[–—-]\\s*(\\d{1,3}))?)?","giu");
function scan(root){
 if(!root)return;
 const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(n){return n.parentElement&&n.parentElement.closest("a,button,script,style,textarea,input")?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT;}});
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(node=>{const value=node.nodeValue;pattern.lastIndex=0;let match,last=0,changed=false;const fragment=document.createDocumentFragment();
 while((match=pattern.exec(value))){const book=match[2],chapter=Number(match[3]),verse=Number(match[4]||1),info=books.find(x=>x[0]===book);if(!info||chapter<1||chapter>info[1]||verse<1||verse>176)continue;
 const start=match.index+match[1].length;if(start<last)continue;fragment.append(document.createTextNode(value.slice(last,start)));
 const label=match[0].slice(match[1].length),a=document.createElement("a");a.className="bible-reference-link";a.textContent=label;a.href="biblia.html?book="+encodeURIComponent(book)+"&chapter="+chapter+"&verse="+verse+"&return="+encodeURIComponent(location.pathname+location.search+location.hash)+"&source=content";
 a.addEventListener("click",()=>{try{sessionStorage.setItem("cp-bible-return",JSON.stringify({url:location.pathname+location.search+location.hash,scrollY:window.scrollY}));}catch{}});
 fragment.append(a);last=start+label.length;changed=true;
 }
 if(changed){if(last<value.length)fragment.append(document.createTextNode(value.slice(last)));node.parentNode.replaceChild(fragment,node);}
 });
}
function restore(){try{const raw=sessionStorage.getItem("cp-bible-scroll");if(raw!==null){sessionStorage.removeItem("cp-bible-scroll");requestAnimationFrame(()=>window.scrollTo({top:Number(raw)||0,behavior:"auto"}));}}catch{}}
const root=document.querySelector("main")||document.body;scan(root);
new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(node=>{if(node.nodeType===Node.TEXT_NODE)scan(node.parentNode);else if(node.nodeType===Node.ELEMENT_NODE)scan(node);}))).observe(root,{childList:true,subtree:true});
restore();
})();