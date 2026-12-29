(function(){
 const links=[["index.html","⌂","Início"],["biblia.html","▤","Bíblia"],["devocionais.html","☀","Devocionais"],["favoritos.html","☆","Favoritos"]];
 const current=location.pathname.split("/").pop()||"index.html";
 const nav=document.createElement("nav");nav.className="app-bottom-nav";nav.setAttribute("aria-label","Navegação principal");
 links.forEach(([href,icon,label])=>{const a=document.createElement("a");a.href=href;a.className=current===href?"active":"";if(current===href)a.setAttribute("aria-current","page");const i=document.createElement("span");i.className="app-nav-icon";i.setAttribute("aria-hidden","true");i.textContent=icon;const t=document.createElement("span");t.textContent=label;a.append(i,t);nav.append(a)});
 document.body.append(nav);
})();