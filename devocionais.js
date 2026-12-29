const legacyDevotionals = [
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
];;

const journeyDevotionals = [
  {
    day: 1,
    title: "Deus está cuidando de você", category: "Confiança", reference: "1 Pedro 5:7",
    reading: "Leia a passagem e observe o convite para entregar a Deus suas preocupações.", reflection: "Deus conhece aquilo que pesa em nosso coração. Entregar nossas preocupações a ele não significa ignorar responsabilidades, mas reconhecer que não precisamos carregar tudo sozinhos. Podemos buscar ajuda, agir no que está ao nosso alcance e confiar no cuidado do Senhor.", practice: "Identifique uma preocupação e escreva uma atitude concreta que pode tomar hoje. Depois, reserve um momento para orar sobre o que não consegue controlar.", prayer: "Senhor, recebe minhas preocupações e ajuda-me a caminhar com confiança. Dá-me serenidade para agir com sabedoria e descansar no teu cuidado. Amém."
  },
  {
    day: 2,
    title: "Confie em Deus, mesmo sem entender", category: "Confiança", reference: "Provérbios 3:5",
    reading: "Leia o versículo e reflita sobre confiar no Senhor de todo o coração.", reflection: "Nem sempre entendemos o caminho que estamos percorrendo. A confiança em Deus nos chama a não depender apenas da nossa visão limitada. Isso não elimina perguntas; ensina-nos a buscar direção com humildade, oração e atenção aos princípios da Palavra.", practice: "Antes de decidir algo importante, ore, avalie suas opções e procure conselho sábio.", prayer: "Pai, ajuda-me a confiar em ti mesmo quando não compreendo tudo. Guia meus passos e dá-me discernimento. Amém."
  },
  {
    day: 3,
    title: "Não tenha medo, Deus está com você", category: "Coragem", reference: "Isaías 41:10",
    reading: "Leia a passagem e observe as promessas de presença e fortalecimento.", reflection: "O medo pode surgir diante de mudanças, perdas ou desafios. A promessa da presença de Deus nos encoraja a enfrentar cada situação com fé. Coragem não é ausência de medo, mas seguir adiante buscando apoio e fazendo o que é correto.", practice: "Escolha uma situação que tem evitado por medo e dê um pequeno passo responsável para enfrentá-la.", prayer: "Senhor, fortalece meu coração. Ajuda-me a não ser dominado pelo medo e a lembrar que posso buscar tua presença em cada passo. Amém."
  },
  {
    day: 4,
    title: "A oração transforma nosso coração", category: "Oração", reference: "Filipenses 4:6–7",
    reading: "Leia o texto e observe a relação entre oração, gratidão e paz.", reflection: "A oração não é apenas uma lista de pedidos. É também um espaço de sinceridade, escuta e entrega. Ao apresentar nossas preocupações a Deus, podemos encontrar serenidade para responder às situações com mais equilíbrio.", practice: "Separe alguns minutos para falar com Deus sobre suas preocupações e agradecer por algo concreto.", prayer: "Deus, recebe minhas palavras e conhece meu coração. Ensina-me a orar com sinceridade e a viver a paz que vem de ti. Amém."
  },
  {
    day: 5,
    title: "Deus renova suas forças", category: "Esperança", reference: "Isaías 40:31",
    reading: "Leia a passagem e reflita sobre esperar no Senhor.", reflection: "Há períodos em que o cansaço parece maior que nossas forças. Esperar no Senhor é continuar buscando nele sustento, sem negar nossos limites. Descanso, cuidado com o corpo e apoio de pessoas confiáveis também podem fazer parte desse processo.", practice: "Respeite seus limites hoje e escolha uma atitude que ajude a recuperar suas forças.", prayer: "Senhor, renova minhas forças e dá-me sabedoria para reconhecer meus limites. Sustenta-me e guia meus passos. Amém."
  },
  {
    day: 6,
    title: "Aprenda a perdoar", category: "Perdão", reference: "Efésios 4:32",
    reading: "Leia a passagem e observe o chamado à bondade e à compaixão.", reflection: "O perdão é um caminho que pode levar tempo. Ele não significa negar a dor, esquecer o ocorrido ou aceitar novas agressões. Podemos buscar um coração livre do desejo de vingança e, ao mesmo tempo, estabelecer limites e procurar justiça e proteção.", practice: "Reflita sobre um passo seguro em direção à paz. Se necessário, procure apoio de alguém de confiança.", prayer: "Pai, cuida das minhas feridas. Ajuda-me a caminhar no perdão com sabedoria, sem abrir mão da segurança e da dignidade. Amém."
  },
  {
    day: 7,
    title: "Seja grato pelas pequenas coisas", category: "Gratidão", reference: "1 Tessalonicenses 5:18",
    reading: "Leia o versículo e pense no lugar da gratidão na vida diária.", reflection: "A gratidão não exige que tudo esteja perfeito. Ela nos ajuda a reconhecer sinais de cuidado e motivos reais para agradecer, mesmo em dias difíceis. Ser grato também nos torna mais atentos às pessoas e oportunidades que muitas vezes passam despercebidas.", practice: "Anote três coisas simples pelas quais você é grato hoje e agradeça a alguém que fez diferença.", prayer: "Senhor, abre meus olhos para reconhecer tuas dádivas. Ensina-me a cultivar gratidão em todas as circunstâncias. Amém."
  },
  {
    day: 8,
    title: "Deus tem um propósito para sua vida", category: "Propósito", reference: "Efésios 2:10",
    reading: "Leia a passagem e observe como a fé se relaciona com boas obras.", reflection: "Nossa vida tem valor e pode expressar o bem nas escolhas cotidianas. Propósito não precisa ser descoberto de uma só vez: muitas vezes aparece no modo como servimos, trabalhamos, cuidamos das pessoas e usamos os dons que recebemos.", practice: "Pense em uma habilidade sua e encontre uma maneira prática de usá-la para ajudar alguém.", prayer: "Deus, orienta minha vida e ajuda-me a reconhecer oportunidades de fazer o bem. Que minhas atitudes expressem teu amor. Amém."
  },
  {
    day: 9,
    title: "Aprenda a esperar o tempo de Deus", category: "Paciência", reference: "Eclesiastes 3:1",
    reading: "Leia o texto e reflita sobre os diferentes tempos da vida.", reflection: "Esperar pode ser difícil, especialmente quando desejamos respostas imediatas. A sabedoria está em reconhecer o tempo de cada processo sem abandonar nossas responsabilidades. Enquanto esperamos, podemos crescer, aprender e preparar o próximo passo.", practice: "Escolha uma tarefa importante que depende de paciência e avance nela sem tentar apressar o que não controla.", prayer: "Senhor, dá-me paciência para respeitar os processos e coragem para fazer minha parte no tempo certo. Amém."
  },
  {
    day: 10,
    title: "Confie mesmo quando não vê a saída", category: "Fé", reference: "2 Coríntios 5:7",
    reading: "Leia a passagem e reflita sobre caminhar pela fé.", reflection: "Nem sempre conseguimos enxergar como uma situação vai terminar. A fé nos ajuda a continuar com esperança, mas também nos chama a agir com responsabilidade, procurar orientação e reconhecer as possibilidades que existem diante de nós.", practice: "Dê hoje um passo possível, mesmo que ainda não consiga ver todo o caminho.", prayer: "Pai, ajuda-me a caminhar pela fé. Dá-me clareza para o próximo passo e perseverança para continuar. Amém."
  },
  {
    day: 11,
    title: "Valorize sua família", category: "Família", reference: "Josué 24:15",
    reading: "Leia a passagem e reflita sobre escolhas e compromisso no lar.", reflection: "O cuidado com a família aparece em atitudes diárias: respeito, diálogo, presença e responsabilidade. Cada família tem desafios, e construir um ambiente saudável exige disposição para ouvir, pedir perdão e estabelecer limites quando necessário.", practice: "Demonstre atenção a alguém da família por meio de uma conversa ou gesto concreto de cuidado.", prayer: "Senhor, abençoa minha família. Ensina-nos a cultivar respeito, união e amor em nossas atitudes. Amém."
  },
  {
    day: 12,
    title: "Suas palavras podem construir ou destruir", category: "Sabedoria", reference: "Provérbios 15:1",
    reading: "Leia o versículo e observe o efeito das palavras na convivência.", reflection: "As palavras podem acalmar conflitos ou aumentar feridas. Falar com mansidão não é esconder a verdade, mas escolher o momento e a maneira de expressá-la com respeito. Uma resposta cuidadosa pode abrir espaço para entendimento.", practice: "Antes de responder em uma conversa difícil, respire e pense se suas palavras vão ajudar ou ferir.", prayer: "Deus, guarda minha boca e meu coração. Ajuda-me a falar a verdade com amor, respeito e sabedoria. Amém."
  },
  {
    day: 13,
    title: "Existe esperança para um novo começo", category: "Esperança", reference: "Lamentações 3:22–23",
    reading: "Leia a passagem e observe a lembrança da misericórdia de Deus.", reflection: "Um dia difícil não precisa definir o futuro. A esperança de um novo começo nasce quando reconhecemos que ainda podemos aprender, corrigir caminhos e recomeçar. Não precisamos resolver tudo hoje; podemos dar um passo de cada vez.", practice: "Escolha uma mudança pequena que deseja iniciar e estabeleça uma primeira ação realista.", prayer: "Senhor, obrigado porque tua misericórdia se renova. Dá-me esperança e força para começar de novo. Amém."
  },
  {
    day: 14,
    title: "Pratique a bondade todos os dias", category: "Bondade", reference: "Gálatas 6:9–10",
    reading: "Leia o texto e observe o incentivo a perseverar na prática do bem.", reflection: "A bondade se revela em gestos concretos, mesmo quando ninguém está observando. Às vezes, fazer o bem exige paciência e constância. Pequenas atitudes podem aliviar o dia de alguém e fortalecer uma convivência mais justa.", practice: "Faça hoje uma boa ação que não dependa de reconhecimento ou recompensa.", prayer: "Pai, torna meu coração atento às necessidades das pessoas. Ajuda-me a perseverar no bem com alegria e humildade. Amém."
  },
  {
    day: 15,
    title: "A humildade agrada a Deus", category: "Humildade", reference: "Tiago 4:10",
    reading: "Leia a passagem e reflita sobre a humildade diante de Deus.", reflection: "Humildade não é desprezar a si mesmo. É reconhecer nossas limitações, aprender com os outros e não agir como se fôssemos superiores. Uma pessoa humilde consegue admitir erros e valorizar a contribuição de quem está ao redor.", practice: "Reconheça um erro, agradeça uma orientação ou dê espaço para ouvir alguém com atenção.", prayer: "Senhor, ensina-me a viver com humildade. Ajuda-me a reconhecer meus erros e a tratar todos com respeito. Amém."
  },
  {
    day: 16,
    title: "Alimente sua fé diariamente", category: "Fé", reference: "Romanos 10:17",
    reading: "Leia o versículo e pense na importância de ouvir a Palavra.", reflection: "A fé precisa ser alimentada por uma relação constante com a Palavra de Deus. A leitura bíblica, a oração e a comunhão com outros cristãos ajudam a amadurecer nossa confiança e a colocar os ensinamentos em prática.", practice: "Reserve um horário possível para ler a Bíblia e refletir sobre uma atitude que o texto inspira.", prayer: "Deus, desperta em mim o desejo de conhecer tua Palavra. Que ela fortaleça minha fé e transforme minhas atitudes. Amém."
  },
  {
    day: 17,
    title: "Obedecer a Deus é uma demonstração de amor", category: "Obediência", reference: "João 14:15",
    reading: "Leia a passagem e reflita sobre a ligação entre amor e obediência.", reflection: "O amor a Deus não fica apenas nas declarações. Ele aparece quando procuramos viver seus ensinamentos com sinceridade. Obedecer é uma resposta de amor que alcança nossas escolhas, relacionamentos e responsabilidades.", practice: "Identifique um ensinamento bíblico que você pode praticar de maneira concreta hoje.", prayer: "Senhor, que meu amor por ti seja demonstrado nas minhas escolhas. Dá-me disposição para obedecer com sinceridade. Amém."
  },
  {
    day: 18,
    title: "Ame o próximo como a si mesmo", category: "Amor", reference: "Marcos 12:30–31",
    reading: "Leia a passagem e observe o chamado para amar a Deus e ao próximo.", reflection: "Amar o próximo envolve reconhecer sua dignidade, ouvir suas necessidades e agir com respeito. Esse amor também caminha com limites saudáveis: cuidar de alguém não significa permitir que a pessoa nos faça mal.", practice: "Pense em alguém que precisa de atenção e ofereça ajuda de uma maneira respeitosa e possível.", prayer: "Pai, ensina-me a amar com atitudes. Dá-me sensibilidade para respeitar e cuidar das pessoas ao meu redor. Amém."
  },
  {
    day: 19,
    title: "Não deixe o desânimo vencer você", category: "Coragem", reference: "Josué 1:9",
    reading: "Leia a passagem e observe o chamado à coragem diante de uma missão.", reflection: "O desânimo pode surgir quando os resultados demoram ou os desafios parecem grandes. A coragem bíblica não é negar as dificuldades, mas buscar força para continuar com responsabilidade, um passo de cada vez.", practice: "Divida uma tarefa difícil em etapas menores e conclua hoje a primeira delas.", prayer: "Senhor, fortalece-me quando o desânimo chegar. Ajuda-me a continuar com coragem, sabedoria e perseverança. Amém."
  },
  {
    day: 20,
    title: "A paz de Deus guarda seu coração", category: "Paz", reference: "João 14:27",
    reading: "Leia a passagem e reflita sobre a paz que Jesus oferece.", reflection: "A paz de Deus não significa ausência de problemas. Ela pode sustentar nosso coração enquanto enfrentamos situações que exigem decisões e mudanças. Buscar essa paz também envolve cuidar dos pensamentos, conversar e procurar ajuda quando necessário.", practice: "Faça uma pausa, respire com calma e apresente a Deus aquilo que está inquietando você.", prayer: "Jesus, acalma meu coração e guia minhas decisões. Ajuda-me a buscar a paz sem fugir das responsabilidades. Amém."
  },
  {
    day: 21,
    title: "Entregue sua ansiedade a Deus", category: "Confiança", reference: "1 Pedro 5:7",
    reading: "Leia o versículo e observe o convite para lançar sobre Deus as preocupações.", reflection: "A ansiedade pode fazer o futuro parecer maior do que o presente. Entregar as preocupações a Deus é reconhecer nossas limitações e buscar apoio. Podemos orar, organizar o que está ao nosso alcance e conversar com pessoas preparadas quando o peso estiver difícil de suportar.", practice: "Anote o que preocupa você, separe o que pode fazer hoje e compartilhe o restante com Deus em oração.", prayer: "Senhor, recebe minhas preocupações. Dá-me serenidade para cuidar do que está ao meu alcance e humildade para pedir ajuda quando precisar. Amém."
  },
  {
    day: 22,
    title: "Permaneça em Cristo", category: "Vida com Deus", reference: "João 15:4–5",
    reading: "Leia a passagem e reflita sobre a imagem da videira e dos ramos.", reflection: "Permanecer em Cristo é cultivar uma relação contínua com ele, permitindo que seus ensinamentos orientem nossas escolhas. Essa caminhada cresce na oração, na Palavra, na comunhão e em atitudes que demonstram amor.", practice: "Escolha um momento do dia para estar com Deus e pratique um ensinamento de Jesus.", prayer: "Jesus, ajuda-me a permanecer em ti. Que minhas palavras e atitudes revelem os frutos de uma vida ligada a ti. Amém."
  },
  {
    day: 23,
    title: "Nunca se esqueça de agradecer", category: "Gratidão", reference: "Salmos 103:2",
    reading: "Leia o versículo e reflita sobre lembrar os benefícios recebidos.", reflection: "A rotina pode fazer com que a gente se acostume com coisas importantes e deixe de reconhecê-las. A gratidão nos ajuda a lembrar do cuidado recebido e a não tratar como garantido o bem que chega até nós.", practice: "Agradeça hoje a Deus por algo que costuma passar despercebido e demonstre gratidão a uma pessoa.", prayer: "Senhor, não quero esquecer teu cuidado. Dá-me um coração agradecido e atento às bênçãos de cada dia. Amém."
  },
  {
    day: 24,
    title: "Você nunca está sozinho", category: "Confiança", reference: "Deuteronômio 31:8",
    reading: "Leia a passagem e observe a promessa da presença de Deus.", reflection: "Há momentos em que podemos nos sentir isolados, mas não precisamos enfrentar tudo sem apoio. A presença de Deus é fonte de coragem, e buscar a companhia de pessoas confiáveis também é uma atitude importante.", practice: "Procure alguém de confiança para conversar ou ofereça companhia a quem possa estar precisando.", prayer: "Pai, lembra-me de tua presença e aproxima de mim pessoas que possam caminhar comigo. Ajuda-me também a ser apoio para outros. Amém."
  },
  {
    day: 25,
    title: "Não fique preso ao passado", category: "Esperança", reference: "Filipenses 3:13–14",
    reading: "Leia a passagem e reflita sobre prosseguir em direção ao alvo.", reflection: "O passado pode ensinar, mas não precisa controlar todas as decisões de hoje. Reconhecer erros, aprender com experiências e reparar o que for possível ajuda a seguir adiante com maturidade. O recomeço acontece por meio de passos concretos.", practice: "Identifique uma lição do passado e uma atitude que pode ajudar você a avançar hoje.", prayer: "Senhor, ajuda-me a aprender com o que passou sem ficar preso a isso. Guia-me em direção a escolhas melhores. Amém."
  },
  {
    day: 26,
    title: "Sirva com amor e alegria", category: "Serviço", reference: "Gálatas 5:13",
    reading: "Leia o versículo e reflita sobre liberdade e serviço ao próximo.", reflection: "Servir não é buscar reconhecimento nem aceitar exploração. É usar nossa liberdade e nossos dons para contribuir com o bem, respeitando a dignidade e os limites de todos. O serviço cristão nasce do amor e se expressa em atitudes práticas.", practice: "Ofereça ajuda em uma tarefa ou necessidade real, respeitando suas condições e as da outra pessoa.", prayer: "Deus, dá-me disposição para servir com amor e alegria. Que minhas atitudes sejam úteis e respeitosas. Amém."
  },
  {
    day: 27,
    title: "Busque primeiro o Reino de Deus", category: "Prioridades", reference: "Mateus 6:33",
    reading: "Leia a passagem e observe o convite para colocar Deus em primeiro lugar.", reflection: "Buscar o Reino de Deus é orientar a vida pelos valores de justiça, amor e fidelidade. Isso não significa abandonar as necessidades diárias, mas organizar prioridades para que a fé influencie a maneira como trabalhamos, tratamos pessoas e tomamos decisões.", practice: "Reveja sua agenda e escolha uma atitude que coloque os valores de Deus em prática hoje.", prayer: "Senhor, orienta minhas prioridades. Ajuda-me a buscar teu Reino e a viver com justiça, amor e confiança. Amém."
  },
  {
    day: 28,
    title: "Confie nas promessas de Deus", category: "Fé", reference: "Números 23:19",
    reading: "Leia a passagem e reflita sobre a fidelidade de Deus.", reflection: "A confiança nas promessas de Deus precisa estar ligada ao que as Escrituras realmente ensinam, sem transformar desejos pessoais em garantias. Podemos descansar no caráter fiel de Deus e continuar caminhando com esperança, mesmo quando não sabemos como as situações vão se resolver.", practice: "Escolha uma promessa bíblica, leia seu contexto e anote o que ela revela sobre o caráter de Deus.", prayer: "Pai, firma minha confiança em tua fidelidade. Ajuda-me a compreender tua Palavra com cuidado e a viver com esperança. Amém."
  },
  {
    day: 29,
    title: "Viva cada dia com fé", category: "Fé", reference: "Hebreus 11:1",
    reading: "Leia o versículo e reflita sobre a definição bíblica de fé.", reflection: "Viver pela fé é confiar em Deus e permitir que essa confiança apareça nas escolhas de cada dia. A fé não elimina a necessidade de planejamento, responsabilidade ou discernimento; ela dá sentido e direção à caminhada.", practice: "Escolha uma atitude de fé que possa ser praticada hoje: agir com honestidade, perseverar ou oferecer ajuda.", prayer: "Senhor, fortalece minha fé nas pequenas decisões. Ajuda-me a viver com confiança, responsabilidade e amor. Amém."
  },
  {
    day: 30,
    title: "Entregue seu futuro nas mãos de Deus", category: "Confiança", reference: "Provérbios 16:3",
    reading: "Leia a passagem e reflita sobre confiar a Deus seus planos e trabalhos.", reflection: "Planejar o futuro é importante, mas não temos controle sobre todos os resultados. Entregar nossos planos a Deus é trabalhar com dedicação, rever caminhos quando necessário e manter o coração aberto à direção dele.", practice: "Escreva um plano que deseja realizar e defina uma ação prática e responsável para começar.", prayer: "Senhor, entrego meus planos a ti. Guia minhas decisões, abençoa meu trabalho e ajuda-me a aceitar com sabedoria os caminhos que surgirem. Amém."
  }
];
const devotionals = [...legacyDevotionals, ...journeyDevotionals];

const list = document.getElementById("devotionalList");
const search = document.getElementById("devotionalSearch");
const count = document.getElementById("devotionalCount");
const filterContainer = document.getElementById("devotionalFilters");
const categories = ["Todos", ...new Set([...legacyDevotionals, ...journeyDevotionals].map(item => item.category))];
filterContainer.innerHTML = "";
categories.forEach(category => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "filter-button" + (category === "Todos" ? " active" : "");
  button.dataset.filter = category;
  button.textContent = category;
  filterContainer.append(button);
});
const filterButtons = [...filterContainer.querySelectorAll("[data-filter]")];
const progressKey = "conhecendo-palavra-devocional-jornada-v1";
let completedDays = new Set();
try { completedDays = new Set(JSON.parse(localStorage.getItem(progressKey) || "[]")); } catch { completedDays = new Set(); }
const journeyPanel = document.createElement("section");
journeyPanel.className = "devotional-journey";
journeyPanel.setAttribute("aria-label", "Progresso da jornada de 30 dias");
journeyPanel.innerHTML = `<h2>Jornada de 30 dias</h2><p id="journeyStatus"></p><div class="journey-track"><div class="journey-fill" id="journeyFill"></div></div><p class="journey-note">Leia no seu ritmo. Seu progresso fica salvo neste dispositivo.</p><p class="journey-next" id="journeyNext"></p><button type="button" class="journey-resume" id="journeyResume">Continuar jornada</button>`;
document.querySelector(".study-library").insertBefore(journeyPanel, document.querySelector(".study-search-label"));
const journeyStatus = journeyPanel.querySelector("#journeyStatus");
const journeyFill = journeyPanel.querySelector("#journeyFill");
const journeyNext = journeyPanel.querySelector("#journeyNext");
const journeyResume = journeyPanel.querySelector("#journeyResume");
function saveProgress() { localStorage.setItem(progressKey, JSON.stringify([...completedDays])); }
function updateProgress() {
  const n = completedDays.size;
  const nextDay = journeyDevotionals.find(item => !completedDays.has(item.day));
  journeyStatus.textContent = `${n} de 30 dias concluídos`;
  journeyFill.style.width = `${Math.min(n, 30) / 30 * 100}%`;
  journeyNext.textContent = nextDay ? `Seu próximo passo: Dia ${nextDay.day} — ${nextDay.title}` : "Parabéns! Você concluiu os 30 dias da jornada.";
  journeyResume.textContent = nextDay ? `Continuar no Dia ${nextDay.day}` : "Rever o Dia 1";
  journeyResume.dataset.day = String(nextDay ? nextDay.day : 1);
}
journeyResume.addEventListener("click", () => {
  activeFilter = "Todos";
  search.value = "";
  filterButtons.forEach(item => item.classList.toggle("active", item.dataset.filter === "Todos"));
  renderDevotionals();
  const target = list.querySelector(`details[data-day="${journeyResume.dataset.day}"]`);
  if (target) {
    target.open = true;
    target.scrollIntoView({behavior:"smooth", block:"start"});
  }
});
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
    if (item.day) details.dataset.day = String(item.day);
    if (item.day && !completedDays.has(item.day) && item.day === journeyDevotionals.find(day => !completedDays.has(day.day))?.day) article.classList.add("devotional-next");
    const summary = document.createElement("summary");
    const number = document.createElement("span");
    number.className = "study-number";
    number.textContent = item.day ? `Dia ${String(item.day).padStart(2, "0")}` : `Extra ${String(index + 1).padStart(2, "0")}`;
    const heading = document.createElement("span");
    heading.className = "devotional-heading";
    const title = document.createElement("strong");
    title.textContent = item.title;
    const meta = document.createElement("small");
    meta.className = "devotional-meta";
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
    if (item.day) {
      const complete = document.createElement("button");
      complete.type = "button"; complete.className = "journey-complete";
      const refreshButton = () => { complete.textContent = completedDays.has(item.day) ? "✓ Dia concluído — desfazer" : "Marcar dia como concluído"; complete.setAttribute("aria-pressed", String(completedDays.has(item.day))); };
      refreshButton();
      complete.addEventListener("click", () => { if (completedDays.has(item.day)) completedDays.delete(item.day); else completedDays.add(item.day); saveProgress(); refreshButton(); updateProgress(); renderDevotionals(); });
      body.append(complete);
    }
    window.PalavraViva.addControls(body,{type:"Devocional",id:"devocional-"+(item.day?"dia-"+item.day:item.title.toLowerCase().replace(/[^a-z0-9]+/g,"-")),title:item.title,subtitle:item.reference,text:[item.reading,item.reflection,item.practice,item.prayer].join(" ")});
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
updateProgress();
