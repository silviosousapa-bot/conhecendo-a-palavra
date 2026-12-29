(function(){
 const links=[["index.html","⌂","Início"],["biblia.html","▤","Bíblia"],["historias.html","✦","Histórias"],["devocionais.html","☀","Devocionais"],["index.html#conteudos","⋯","Mais"]];
 const current=location.pathname.split("/").pop()||"index.html";
 const mainPages=["index.html","biblia.html","historias.html","devocionais.html"];
 const bar=document.createElement("nav");bar.className="app-bottom-nav";bar.setAttribute("aria-label","Navegação principal");
 links.forEach(([href,icon,label],index)=>{const a=document.createElement("a");a.href=href;const active=index===4?!mainPages.includes(current):current===href;a.className=active?"active":"";if(active)a.setAttribute("aria-current","page");const glyph=document.createElement("span");glyph.className="app-nav-icon";glyph.setAttribute("aria-hidden","true");glyph.textContent=icon;const caption=document.createElement("span");caption.textContent=label;a.append(glyph,caption);bar.append(a)});
 document.body.append(bar);
})();