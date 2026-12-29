const devotionals = [
  {
    title: "Quando a fé parece pequena",
    category: "Fé",
    reference: "Mateus 17:20; Hebreus 11:1",
    reading: "Leia as passagens indicadas e observe como a Bíblia apresenta a fé e a confiança em Deus.",
    reflection: "Nem sempre a fé se manifesta em grandes sentimentos. Às vezes, ela aparece em uma decisão simples: continuar buscando a Deus, mesmo quando ainda não enxergamos o resultado. A fé não é fingir que os problemas não existem; é escolher não permitir que eles sejam maiores do que a confiança que depositamos em Deus.",
    practice: "Pense em uma situação que tem preocupado você. Em vez de tentar resolver tudo de uma vez, escolha hoje um passo responsável e entregue a Deus aquilo que não está sob seu controle.",
    prayer: "Senhor, fortalece minha fé. Ajuda-me a confiar em ti nos dias fáceis e também nos dias difíceis. Dá-me coragem para dar o próximo passo. Amém."
  },
  {
    title: "Descansar enquanto confiamos",
    category: "Confiança",
    reference: "Salmos 37:3–7; Provérbios 3:5–6",
    reading: "Leia os textos com calma e perceba os convites para confiar, fazer o bem e entregar o caminho ao Senhor.",
    reflection: "Confiar em Deus não significa ficar parado ou abandonar nossas responsabilidades. Significa agir com honestidade e dedicação, reconhecendo que não controlamos todas as circunstâncias. Há momentos em que precisamos fazer a nossa parte e, depois, aprender a esperar sem deixar a ansiedade conduzir nossas escolhas.",
    practice: "Identifique uma preocupação que tem ocupado seus pensamentos. Anote o que está ao seu alcance fazer e qual parte precisa ser entregue a Deus.",
    prayer: "Pai, ensina-me a fazer o que é correto e a descansar no teu cuidado. Guia minhas decisões e acalma meu coração enquanto espero. Amém."
  },
  {
    title: "O amor que se transforma em atitude",
    category: "Amor",
    reference: "1 Coríntios 13:4–7; João 13:34–35",
    reading: "Leia as passagens e observe quais atitudes caracterizam o amor apresentado nas Escrituras.",
    reflection: "O amor bíblico vai além das palavras. Ele se revela na paciência, na bondade, no respeito e na disposição de cuidar. Amar não significa aceitar injustiças ou deixar de estabelecer limites saudáveis. Significa tratar o próximo com dignidade e buscar o bem, inclusive nas conversas difíceis.",
    practice: "Hoje, demonstre cuidado por alguém de maneira concreta: escute sem interromper, ofereça ajuda ou procure resolver uma situação com respeito.",
    prayer: "Deus, ensina-me a amar com atitudes verdadeiras. Dá-me paciência, humildade e sabedoria para tratar as pessoas com dignidade. Amém."
  },
  {
    title: "Esperança nos dias difíceis",
    category: "Esperança",
    reference: "Romanos 15:13; Lamentações 3:21–24",
    reading: "Leia as passagens e observe de onde vem a esperança descrita nesses textos.",
    reflection: "A esperança cristã não exige que a tristeza desapareça imediatamente. Podemos reconhecer a dor e, ainda assim, lembrar que ela não precisa definir toda a nossa história. Recordar a fidelidade de Deus pode nos ajudar a atravessar um dia de cada vez, procurando também o apoio de pessoas confiáveis quando necessário.",
    practice: "Escreva três coisas pelas quais você pode agradecer hoje. Se estiver enfrentando um momento pesado, converse com alguém de confiança e não enfrente tudo sozinho.",
    prayer: "Senhor, renova minha esperança. Sustenta-me nas dificuldades e mostra-me os próximos passos. Ajuda-me a perceber o cuidado que recebo a cada dia. Amém."
  },
  {
    title: "Sabedoria para escolher o caminho",
    category: "Sabedoria",
    reference: "Tiago 1:5; Provérbios 2:1–6",
    reading: "Leia os textos e observe o incentivo para buscar sabedoria e discernimento.",
    reflection: "Nem toda escolha importante tem uma resposta imediata. A sabedoria cresce quando buscamos orientação, examinamos nossas motivações e consideramos as consequências das nossas atitudes. Pedir conselho a pessoas maduras e comparar nossas decisões com os princípios bíblicos também faz parte de um caminho prudente.",
    practice: "Antes de tomar uma decisão, escreva as opções, os possíveis resultados e os princípios que devem orientar sua escolha. Reserve um momento para orar e refletir.",
    prayer: "Senhor, concede-me sabedoria para escolher com responsabilidade. Livra-me da pressa e ajuda-me a agir com verdade, justiça e amor. Amém."
  },
  {
    title: "Perdoar sem ignorar a dor",
    category: "Amor",
    reference: "Efésios 4:31–32; Colossenses 3:12–13",
    reading: "Leia as passagens e reflita sobre a bondade, a compaixão e o perdão.",
    reflection: "Perdoar pode ser um processo, não um sentimento instantâneo. Isso não apaga o que aconteceu, não elimina consequências e não obriga alguém a permanecer em uma situação de violência ou abuso. O perdão pode caminhar junto com limites, busca de justiça e proteção. Peça a Deus força e sabedoria para dar passos seguros.",
    practice: "Se esse tema toca uma ferida pessoal, respeite seu tempo. Considere conversar com alguém preparado e de confiança para receber apoio.",
    prayer: "Deus, cuida das minhas feridas e guia meu coração no caminho do perdão. Dá-me discernimento para estabelecer limites saudáveis e buscar a paz com segurança. Amém."
  },
  {
    title: "A força de recomeçar",
    category: "Esperança",
    reference: "Isaías 40:28–31; Filipenses 3:13–14",
    reading: "Leia as passagens e observe como elas falam sobre renovar as forças e prosseguir.",
    reflection: "Um recomeço não precisa ser perfeito para ser importante. Podemos aprender com o que passou sem viver presos ao passado. Deus nos convida a caminhar com perseverança, reconhecendo nossas limitações e dando passos possíveis. Pequenas mudanças consistentes podem abrir espaço para uma nova etapa.",
    practice: "Escolha uma atitude simples e saudável para retomar hoje. Defina um primeiro passo pequeno, realista e que você consiga cumprir.",
    prayer: "Pai, dá-me forças para recomeçar com humildade e perseverança. Ajuda-me a aprender com o passado e a caminhar com esperança. Amém."
  }
];

const list = document.getElementById("devotionalList");
const search = document.getElementById("devotionalSearch");
const count = document.getElementById("devotionalCount");
const filterButtons = [...document.querySelectorAll("[data-filter]")];
let activeFilter = "Todos";

function renderDevotionals() {
  const term = search.value.trim().toLocaleLowerCase("pt-BR");
  const filtered = devotionals.filter(item => {
    const matchesFilter = activeFilter === "Todos" || item.category === activeFilter;
    const content = [item.title, item.category, item.reference, item.reflection, item.practice].join(" ").toLocaleLowerCase("pt-BR");
    return matchesFilter && content.includes(term);
  });

  count.textContent = filtered.length === 1 ? "1 reflexão encontrada" : `${filtered.length} reflexões encontradas`;
  list.innerHTML = "";

  if (!filtered.length) {
    const empty = document.createElement("p");
    empty.className = "devotional-empty";
    empty.textContent = "Nenhuma reflexão encontrada. Tente outro termo ou escolha Todos.";
    list.append(empty);
    return;
  }

  filtered.forEach((item, index) => {
    const article = document.createElement("article");
    article.className = "devotional-card";
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    const number = document.createElement("span");
    number.className = "study-number";
    number.textContent = String(index + 1).padStart(2, "0");
    const heading = document.createElement("span");
    heading.className = "devotional-heading";
    const title = document.createElement("strong");
    title.textContent = item.title;
    const meta = document.createElement("small");
    meta.textContent = `${item.category} • ${item.reference}`;
    heading.append(title, meta);
    summary.append(number, heading);
    details.append(summary);

    const body = document.createElement("div");
    body.className = "devotional-body";
    [
      ["Leia", item.reading],
      ["Reflita", item.reflection],
      ["Coloque em prática", item.practice],
      ["Ore", item.prayer]
    ].forEach(([label, value]) => {
      const section = document.createElement("section");
      const h = document.createElement("h3");
      h.textContent = label;
      const p = document.createElement("p");
      p.textContent = value;
      section.append(h, p);
      body.append(section);
    });
    details.append(body);
    article.append(details);
    list.append(article);
  });
}

search.addEventListener("input", renderDevotionals);
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach(item => item.classList.toggle("active", item === button));
    renderDevotionals();
  });
});
renderDevotionals();
