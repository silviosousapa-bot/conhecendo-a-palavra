const prayers=[
{title:"Oração da manhã",category:"Dia a dia",subtitle:"Para começar o dia com fé",verse:"Salmos 5:3",text:"Senhor Deus, obrigado por este novo dia. Guia meus pensamentos, minhas palavras e minhas atitudes. Dá-me sabedoria para fazer boas escolhas, paciência diante dos desafios e um coração atento ao bem. Que eu possa agir com amor, honestidade e respeito. Amém."},
{title:"Oração da noite",category:"Dia a dia",subtitle:"Para encerrar o dia em paz",verse:"Salmos 4:8",text:"Deus, agradeço por me acompanhar ao longo deste dia. Entrego a ti minhas preocupações, meus erros e aquilo que não consegui resolver. Ajuda-me a descansar, renovar minhas forças e acordar com esperança. Cuida de mim e das pessoas que amo. Amém."},
{title:"Oração pela família",category:"Família",subtitle:"Pedindo união, cuidado e sabedoria",verse:"Josué 24:15",text:"Senhor, coloco minha família diante de ti. Ensina-nos a conversar com respeito, a perdoar, a cuidar uns dos outros e a atravessar juntos os momentos difíceis. Que haja amor, proteção, responsabilidade e paz em nosso lar. Amém."},
{title:"Oração em momentos difíceis",category:"Momentos difíceis",subtitle:"Quando o coração precisa de força",verse:"Salmos 46:1",text:"Meu Deus, neste momento estou enfrentando dificuldades e preciso de força. Ajuda-me a enxergar o próximo passo, a procurar apoio quando necessário e a não perder a esperança. Dá-me serenidade para lidar com o que não posso controlar e coragem para agir no que está ao meu alcance. Amém."},
{title:"Oração de agradecimento",category:"Gratidão",subtitle:"Reconhecendo as bênçãos do cotidiano",verse:"1 Tessalonicenses 5:18",text:"Senhor, obrigado pela vida, pelas oportunidades, pelas pessoas que caminham comigo e pelas pequenas alegrias de cada dia. Ajuda-me a reconhecer o que recebo, a repartir o bem e a manter um coração grato mesmo quando a caminhada é difícil. Amém."},
{title:"Oração por saúde e recuperação",category:"Momentos difíceis",subtitle:"Pedindo cuidado e ânimo",verse:"Salmos 41:3",text:"Deus, peço cuidado e força para quem está enfrentando enfermidade ou recuperação. Dá ânimo à pessoa que sofre, sabedoria aos profissionais que cuidam dela e apoio a familiares e amigos. Ajuda-nos a buscar o tratamento necessário e a encontrar esperança durante o processo. Amém."},
{title:"Oração por sabedoria",category:"Dia a dia",subtitle:"Antes de tomar uma decisão",verse:"Tiago 1:5",text:"Senhor, preciso tomar decisões e desejo agir com sabedoria. Ajuda-me a avaliar as opções com calma, considerar as consequências e escolher o que é correto. Que eu saiba ouvir bons conselhos e agir com humildade e responsabilidade. Amém."},
{title:"Oração pelos filhos",category:"Família",subtitle:"Pedindo orientação e proteção",verse:"Provérbios 22:6",text:"Deus, entrego meus filhos aos teus cuidados. Dá-me sabedoria para orientar, paciência para ensinar e sensibilidade para ouvir. Que eles encontrem pessoas boas pelo caminho e cresçam com amor, respeito, responsabilidade e esperança. Amém."}
];
let active="Todas";
const list=document.querySelector("#prayerList");
const search=document.querySelector("#prayerSearch");
function render(){
 const term=search.value.trim().toLocaleLowerCase("pt-BR");
 const data=prayers.filter(p=>(active==="Todas"||p.category===active)&&(p.title+" "+p.subtitle+" "+p.category+" "+p.verse).toLocaleLowerCase("pt-BR").includes(term));
 if(!data.length){list.innerHTML='<p class="study-disclaimer">Nenhuma oração encontrada. Tente outro termo ou categoria.</p>';return;}
 list.innerHTML=data.map((p,i)=>`<details class="study-item prayer-item"><summary><span class="study-number">🙏</span><span><span class="study-title">${p.title}</span><span class="study-subtitle">${p.subtitle}</span></span></summary><div class="study-body"><span class="prayer-category">${p.category}</span><h3>Referência para reflexão</h3><p>${p.verse}</p><h3>Oração</h3><p class="prayer-text">${p.text}</p><button class="copy-prayer" type="button" data-index="${prayers.indexOf(p)}">Copiar oração</button></div></details>`).join("");
 list.querySelectorAll(".copy-prayer").forEach(btn=>btn.addEventListener("click",async()=>{
  const p=prayers[Number(btn.dataset.index)];
  try{await navigator.clipboard.writeText(p.title+"\n\n"+p.text);btn.textContent="Oração copiada!";}
  catch{btn.textContent="Selecione e copie o texto";}
 }));
}
search.addEventListener("input",render);
document.querySelectorAll(".filter-button").forEach(btn=>btn.addEventListener("click",()=>{
 active=btn.dataset.filter;
 document.querySelectorAll(".filter-button").forEach(b=>b.classList.toggle("active",b===btn));
 render();
}));
render();