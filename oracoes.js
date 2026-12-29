const prayers = [
  {
    "title": "Oração da manhã",
    "category": "Dia a dia",
    "subtitle": "Começando o dia com Deus",
    "verse": "Salmos 5:3",
    "text": "Senhor Deus, obrigado por este novo dia. Guia meus pensamentos, minhas palavras e minhas atitudes. Dá-me sabedoria para fazer boas escolhas, paciência diante dos desafios e um coração atento ao bem. Que eu possa agir com amor, honestidade e respeito. Amém."
  },
  {
    "title": "Oração da noite",
    "category": "Dia a dia",
    "subtitle": "Encerrando o dia em paz",
    "verse": "Salmos 4:8",
    "text": "Deus, agradeço por me acompanhar ao longo deste dia. Entrego a ti minhas preocupações, meus erros e aquilo que não consegui resolver. Ajuda-me a descansar, renovar minhas forças e acordar com esperança. Cuida de mim e das pessoas que amo. Amém."
  },
  {
    "title": "Oração pela família",
    "category": "Família",
    "subtitle": "Pedindo união, cuidado e sabedoria",
    "verse": "Josué 24:15",
    "text": "Senhor, coloco minha família diante de ti. Ensina-nos a conversar com respeito, a perdoar, a cuidar uns dos outros e a atravessar juntos os momentos difíceis. Que haja amor, proteção, responsabilidade e paz em nosso lar. Amém."
  },
  {
    "title": "Oração em momentos difíceis",
    "category": "Momentos difíceis",
    "subtitle": "Quando o coração precisa de força",
    "verse": "Salmos 46:1",
    "text": "Meu Deus, neste momento estou enfrentando dificuldades e preciso de força. Ajuda-me a enxergar o próximo passo, a procurar apoio quando necessário e a não perder a esperança. Dá-me serenidade para lidar com o que não posso controlar e coragem para agir no que está ao meu alcance. Amém."
  },
  {
    "title": "Oração de agradecimento",
    "category": "Gratidão",
    "subtitle": "Reconhecendo as bênçãos do cotidiano",
    "verse": "1 Tessalonicenses 5:18",
    "text": "Senhor, obrigado pela vida, pelas oportunidades, pelas pessoas que caminham comigo e pelas pequenas alegrias de cada dia. Ajuda-me a reconhecer o que recebo, a repartir o bem e a manter um coração grato mesmo quando a caminhada é difícil. Amém."
  },
  {
    "title": "Oração por saúde e recuperação",
    "category": "Momentos difíceis",
    "subtitle": "Pedindo cuidado e ânimo",
    "verse": "Salmos 41:3",
    "text": "Deus, peço cuidado e força para quem está enfrentando enfermidade ou recuperação. Dá ânimo à pessoa que sofre, sabedoria aos profissionais que cuidam dela e apoio a familiares e amigos. Ajuda-nos a buscar o tratamento necessário e a encontrar esperança durante o processo. Amém."
  },
  {
    "title": "Oração por sabedoria",
    "category": "Dia a dia",
    "subtitle": "Antes de tomar uma decisão",
    "verse": "Tiago 1:5",
    "text": "Senhor, preciso tomar decisões e desejo agir com sabedoria. Ajuda-me a avaliar as opções com calma, considerar as consequências e escolher o que é correto. Que eu saiba ouvir bons conselhos e agir com humildade e responsabilidade. Amém."
  },
  {
    "title": "Oração pelos filhos",
    "category": "Família",
    "subtitle": "Pedindo orientação e proteção",
    "verse": "Provérbios 22:6",
    "text": "Deus, entrego meus filhos aos teus cuidados. Dá-me sabedoria para orientar, paciência para ensinar e sensibilidade para ouvir. Que eles encontrem pessoas boas pelo caminho e cresçam com amor, respeito, responsabilidade e esperança. Amém."
  },
  {
    "title": "Oração por proteção",
    "category": "Proteção",
    "subtitle": "Pedindo cuidado para todos os caminhos",
    "verse": "Salmos 121:7-8",
    "text": "Senhor meu Deus, coloco minha vida e minha família em Tuas mãos. Guarda-nos de todo mal, protege nossos caminhos e livra-nos dos perigos que podemos enxergar e daqueles que desconhecemos. Dá-nos sabedoria para tomar decisões e tranquilidade para seguir cada dia confiando em Teu cuidado. Que a Tua presença esteja conosco em casa, no trabalho e por onde passarmos. Em nome de Jesus, amém."
  },
  {
    "title": "Oração por uma oportunidade de trabalho",
    "category": "Trabalho",
    "subtitle": "Pedindo uma oportunidade digna",
    "verse": "Colossenses 3:23-24",
    "text": "Pai amado, Tu conheces minhas necessidades e sabes o quanto desejo uma oportunidade de trabalho. Abre as portas certas, prepara meus caminhos e ajuda-me a reconhecer as oportunidades. Dá-me disposição, responsabilidade e sabedoria para realizar minhas tarefas com dedicação. Sustenta minha casa e ensina-me a confiar em Ti durante a espera. Em nome de Jesus, amém."
  },
  {
    "title": "Oração para liberar o perdão",
    "category": "Perdão",
    "subtitle": "Buscando liberdade para perdoar",
    "verse": "Efésios 4:31-32",
    "text": "Senhor, conhece as feridas que carrego e os sentimentos que pesam em meu coração. Ajuda-me a abandonar a mágoa e a não permitir que a raiva domine minhas atitudes. Dá-me força para perdoar, assim como preciso do Teu perdão. Ensina-me também a estabelecer limites saudáveis quando necessário, sem alimentar o desejo de vingança. Que a Tua paz transforme meu coração. Em nome de Jesus, amém."
  },
  {
    "title": "Oração para fortalecer a fé",
    "category": "Fé",
    "subtitle": "Quando a confiança parece enfraquecer",
    "verse": "Marcos 9:24",
    "text": "Meu Deus, em alguns momentos minha fé fica enfraquecida diante das dificuldades. Ajuda-me a confiar em Ti mesmo quando não consigo compreender o que está acontecendo. Afasta de mim o desânimo e fortalece meu coração com Tua Palavra. Ensina-me a permanecer firme, a buscar Tua presença e a não desistir diante dos obstáculos. Aumenta minha fé e conduz meus passos. Em nome de Jesus, amém."
  },
  {
    "title": "Oração por paz no coração",
    "category": "Paz",
    "subtitle": "Entregando preocupações a Deus",
    "verse": "Filipenses 4:6-7",
    "text": "Senhor Jesus, entrego a Ti minhas preocupações, meus medos e tudo aquilo que tem tirado minha tranquilidade. Acalma meus pensamentos e ajuda-me a não viver dominado pela ansiedade. Ensina-me a orar com confiança, agradecer pelas bênçãos recebidas e esperar com paciência. Que Tua paz guarde meu coração e minha mente, mesmo quando as circunstâncias forem difíceis. Em nome de Jesus, amém."
  },
  {
    "title": "Oração por direção nas decisões",
    "category": "Direção",
    "subtitle": "Pedindo orientação para escolher",
    "verse": "Provérbios 3:5-6",
    "text": "Senhor meu Deus, preciso da Tua orientação para tomar decisões. Muitas vezes não sei qual caminho seguir, mas quero aprender a confiar em Ti. Ilumina minha mente, afasta a confusão e ajuda-me a reconhecer o que é correto. Que minhas escolhas estejam de acordo com os Teus ensinamentos e produzam bons frutos. Em nome de Jesus, amém."
  },
  {
    "title": "Oração pela restauração do casamento",
    "category": "Família",
    "subtitle": "Pedindo diálogo, respeito e reconciliação",
    "verse": "Efésios 4:2-3",
    "text": "Pai amado, entrego meu casamento em Tuas mãos. Ajuda-nos a superar as dificuldades, reconhecer nossos erros e conversar com respeito. Que o amor, a paciência e o perdão estejam presentes em nosso relacionamento. Restaura aquilo que foi enfraquecido e ensina-nos a construir uma união baseada no respeito, na fidelidade e na Tua presença. Em nome de Jesus, amém."
  },
  {
    "title": "Oração antes de começar o trabalho",
    "category": "Trabalho",
    "subtitle": "Consagrando as tarefas do dia",
    "verse": "Salmos 90:17",
    "text": "Senhor, agradeço por mais um dia e pela oportunidade de trabalhar. Acompanha-me durante minhas atividades, protege meus caminhos e dá-me disposição para cumprir minhas responsabilidades. Livra-me de acidentes, conflitos e decisões precipitadas. Que meu trabalho seja realizado com honestidade e dedicação. Abençoa também todos aqueles que dependem do fruto do meu esforço. Em nome de Jesus, amém."
  },
  {
    "title": "Oração para vencer o medo",
    "category": "Fé",
    "subtitle": "Encontrando coragem em Deus",
    "verse": "Isaías 41:10",
    "text": "Meu Deus, existem momentos em que o medo tenta dominar meus pensamentos. Ajuda-me a encontrar coragem na Tua presença. Quando eu me sentir inseguro, lembra-me de que não estou sozinho. Dá-me força para enfrentar os desafios com sabedoria e confiança. Que o medo não me impeça de seguir em frente e cumprir aquilo que é correto. Em nome de Jesus, amém."
  },
  {
    "title": "Oração pelos pais",
    "category": "Família",
    "subtitle": "Pedindo bênçãos e cuidado pelos pais",
    "verse": "Êxodo 20:12",
    "text": "Senhor, coloco meus pais diante de Ti. Abençoa suas vidas, fortalece sua saúde e concede-lhes paz. Retribui todo cuidado, esforço e amor que dedicaram à família. Ajuda-me a tratá-los com respeito, paciência e gratidão. Quando houver dificuldades entre nós, ensina-nos a dialogar e a buscar a reconciliação. Em nome de Jesus, amém."
  },
  {
    "title": "Oração por livramento das tentações",
    "category": "Vida cristã",
    "subtitle": "Buscando firmeza para fazer o que é certo",
    "verse": "Mateus 6:13",
    "text": "Pai celestial, ajuda-me a permanecer firme diante das tentações. Dá-me discernimento para reconhecer aquilo que pode me afastar de Ti. Fortalece minha vontade para escolher o que é certo, mesmo quando for difícil. Afasta de mim as influências que prejudicam minha caminhada e ensina-me a buscar Tua Palavra diariamente. Em nome de Jesus, amém."
  },
  {
    "title": "Oração por uma família unida",
    "category": "Família",
    "subtitle": "Cultivando amor e união no lar",
    "verse": "Salmos 133:1",
    "text": "Senhor, abençoa minha família e fortalece nossos laços. Que dentro de nossa casa exista respeito, diálogo, compreensão e amor. Ajuda-nos a superar as diferenças sem perder a união. Que saibamos apoiar uns aos outros nos momentos difíceis e agradecer juntos pelas bênçãos recebidas. Que nosso lar seja um lugar de paz e acolhimento. Em nome de Jesus, amém."
  },
  {
    "title": "Oração para agradecer pelas pequenas coisas",
    "category": "Gratidão",
    "subtitle": "Reconhecendo as bênçãos cotidianas",
    "verse": "1 Tessalonicenses 5:18",
    "text": "Meu Deus, obrigado pelas bênçãos que muitas vezes passam despercebidas. Agradeço pelo alimento, pela vida, pelo descanso, pelas pessoas que caminham comigo e pelas oportunidades de cada dia. Ajuda-me a não viver reclamando daquilo que falta, mas a reconhecer o valor do que já recebi. Ensina-me a cultivar um coração verdadeiramente agradecido. Em nome de Jesus, amém."
  },
  {
    "title": "Oração por tranquilidade durante a noite",
    "category": "Dia a dia",
    "subtitle": "Entregando o dia antes de dormir",
    "verse": "Salmos 4:8",
    "text": "Senhor, ao terminar este dia, entrego minhas preocupações em Tuas mãos. Acalma meus pensamentos e concede-me uma noite tranquila. Perdoa minhas falhas e ajuda-me a aprender com as experiências de hoje. Protege minha família durante o descanso e prepara meu coração para um novo amanhecer. Que eu possa dormir em paz, confiando no Teu cuidado. Em nome de Jesus, amém."
  },
  {
    "title": "Oração por sabedoria na criação dos filhos",
    "category": "Família",
    "subtitle": "Educando com amor e responsabilidade",
    "verse": "Provérbios 22:6",
    "text": "Pai amado, dá-me sabedoria para educar meus filhos com amor, paciência e responsabilidade. Ajuda-me a ensinar pelo exemplo, corrigir sem humilhar e orientar sem deixar de ouvir. Protege seus caminhos, fortalece seu caráter e ajuda-os a crescer com respeito, honestidade e fé. Que nossa família seja conduzida por princípios que agradam a Ti. Em nome de Jesus, amém."
  },
  {
    "title": "Oração por cura e fortalecimento",
    "category": "Saúde",
    "subtitle": "Pedindo força durante a recuperação",
    "verse": "Jeremias 17:14",
    "text": "Senhor meu Deus, coloco minha saúde em Tuas mãos. Tu conheces minhas dores, minhas limitações e tudo aquilo que estou enfrentando. Dá-me força para atravessar este momento, sabedoria para cuidar do meu corpo e esperança durante o tratamento. Abençoa também os profissionais que cuidam de mim. Que eu encontre consolo e confiança em Tua presença. Em nome de Jesus, amém."
  },
  {
    "title": "Oração por proteção durante uma viagem",
    "category": "Proteção",
    "subtitle": "Pedindo segurança no percurso",
    "verse": "Salmos 121:8",
    "text": "Pai celestial, entrego esta viagem aos Teus cuidados. Protege minha saída, meu percurso e minha chegada. Livra-me de acidentes, perigos e imprevistos. Dá atenção e prudência a todos que estão no caminho. Que eu viaje com tranquilidade e chegue em segurança ao meu destino. Em nome de Jesus, amém."
  },
  {
    "title": "Oração para superar a tristeza",
    "category": "Momentos difíceis",
    "subtitle": "Buscando consolo e esperança",
    "verse": "Salmos 34:18",
    "text": "Senhor, meu coração está triste e existem momentos em que me faltam forças. Aproxima-Te de mim, consola minha alma e ajuda-me a não perder a esperança. Coloca pessoas boas em meu caminho e ensina-me a procurar ajuda quando precisar. Que, pouco a pouco, eu encontre novamente alegria e tranquilidade. Em nome de Jesus, amém."
  },
  {
    "title": "Oração por estabilidade financeira",
    "category": "Finanças",
    "subtitle": "Pedindo sabedoria para administrar recursos",
    "verse": "Filipenses 4:19",
    "text": "Deus amado, conheces minhas necessidades financeiras e as responsabilidades que preciso cumprir. Dá-me sabedoria para administrar meus recursos, controlar os gastos e fazer escolhas responsáveis. Abençoa meu trabalho e abre oportunidades honestas para melhorar minha condição. Que eu não perca a fé nem a honestidade diante das dificuldades. Em nome de Jesus, amém."
  },
  {
    "title": "Oração por reconciliação familiar",
    "category": "Família",
    "subtitle": "Restaurando relacionamentos com amor",
    "verse": "Colossenses 3:13",
    "text": "Senhor, entrego a Ti os conflitos que existem em minha família. Ajuda-nos a reconhecer nossos erros, pedir perdão e abandonar palavras que machucam. Dá-nos humildade para ouvir uns aos outros e disposição para reconstruir os relacionamentos. Que o amor seja maior do que as diferenças e que a paz volte a fazer parte do nosso lar. Em nome de Jesus, amém."
  },
  {
    "title": "Oração para ter paciência",
    "category": "Vida cristã",
    "subtitle": "Aprendendo a esperar com equilíbrio",
    "verse": "Gálatas 5:22-23",
    "text": "Pai, ensina-me a ter paciência quando as coisas não acontecem como espero. Ajuda-me a controlar minhas palavras, minhas reações e meus pensamentos. Que eu saiba esperar sem desistir, ouvir sem julgar e agir sem precipitação. Desenvolve em mim um coração bondoso e equilibrado. Em nome de Jesus, amém."
  },
  {
    "title": "Oração por uma nova oportunidade",
    "category": "Direção",
    "subtitle": "Recomeçando com responsabilidade e fé",
    "verse": "Isaías 43:19",
    "text": "Senhor, estou diante de desafios e desejo encontrar novos caminhos. Abre as portas que forem boas para minha vida e dá-me coragem para aproveitar as oportunidades. Ajuda-me a aprender com os erros do passado e a não permanecer preso ao desânimo. Guia meus passos para que eu avance com responsabilidade e fé. Em nome de Jesus, amém."
  },
  {
    "title": "Oração pelos amigos",
    "category": "Relacionamentos",
    "subtitle": "Abençoando quem caminha conosco",
    "verse": "Provérbios 17:17",
    "text": "Meu Deus, agradeço pelas pessoas que colocaste em meu caminho. Abençoa meus amigos, suas famílias, seus sonhos e suas necessidades. Protege-os nos momentos difíceis e dá-lhes sabedoria em suas decisões. Ajuda-me também a ser um amigo leal, verdadeiro e disposto a oferecer apoio quando alguém precisar. Em nome de Jesus, amém."
  },
  {
    "title": "Oração para vencer o desânimo",
    "category": "Momentos difíceis",
    "subtitle": "Renovando as forças para continuar",
    "verse": "Gálatas 6:9",
    "text": "Senhor, quando o cansaço e o desânimo aparecerem, renova minhas forças. Ajuda-me a lembrar dos motivos pelos quais comecei e a continuar fazendo o bem. Dá-me coragem para enfrentar os obstáculos sem perder a esperança. Ensina-me a respeitar meus limites e a confiar que cada passo correto tem seu valor. Em nome de Jesus, amém."
  },
  {
    "title": "Oração pela igreja",
    "category": "Igreja e comunhão",
    "subtitle": "Pedindo união e serviço cristão",
    "verse": "Efésios 4:3",
    "text": "Pai amado, abençoa Tua igreja e todos aqueles que se dedicam ao serviço cristão. Concede sabedoria aos líderes, fortalece os membros e ajuda-nos a viver em união. Que haja amor, humildade, respeito e compromisso com a Tua Palavra. Ensina-nos a acolher, servir e cuidar uns dos outros. Em nome de Jesus, amém."
  },
  {
    "title": "Oração por um coração humilde",
    "category": "Vida cristã",
    "subtitle": "Aprendendo a agir com humildade",
    "verse": "Tiago 4:10",
    "text": "Senhor meu Deus, ensina-me a viver com humildade. Livra-me do orgulho, da arrogância e da vontade de sempre querer ter razão. Ajuda-me a reconhecer meus erros, aprender com outras pessoas e tratar todos com respeito. Que minhas atitudes demonstrem amor e que eu nunca me esqueça de que preciso da Tua orientação. Em nome de Jesus, amém."
  },
  {
    "title": "Oração por sabedoria no trabalho",
    "category": "Trabalho",
    "subtitle": "Agindo com equilíbrio e responsabilidade",
    "verse": "Tiago 1:5",
    "text": "Pai amado, concede-me sabedoria para resolver os desafios do meu trabalho. Ajuda-me a agir com honestidade, responsabilidade e equilíbrio. Dá-me paciência para lidar com pessoas difíceis e discernimento para tomar boas decisões. Que minhas atitudes sejam corretas e que eu consiga realizar minhas tarefas com dedicação. Em nome de Jesus, amém."
  },
  {
    "title": "Oração pelos jovens",
    "category": "Jovens",
    "subtitle": "Pedindo proteção e boas escolhas",
    "verse": "1 Timóteo 4:12",
    "text": "Senhor, entrego os jovens em Tuas mãos. Protege seus caminhos e ajuda-os a fazer escolhas sábias. Livra-os das más influências, fortalece sua identidade e ensina-os a viver com responsabilidade, respeito e fé. Que encontrem bons exemplos e pessoas que os incentivem a crescer no caminho correto. Em nome de Jesus, amém."
  },
  {
    "title": "Oração para enfrentar mudanças",
    "category": "Direção",
    "subtitle": "Encontrando coragem diante do novo",
    "verse": "Josué 1:9",
    "text": "Deus amado, existem mudanças que despertam insegurança e medo em meu coração. Dá-me coragem para enfrentar o novo e sabedoria para compreender cada situação. Ajuda-me a deixar para trás aquilo que não posso mudar e a fazer minha parte com responsabilidade. Que eu siga em frente confiando em Tua presença. Em nome de Jesus, amém."
  },
  {
    "title": "Oração por quem está desempregado",
    "category": "Trabalho",
    "subtitle": "Pedindo oportunidade e sustento",
    "verse": "Salmos 37:5",
    "text": "Senhor, olha com carinho para aqueles que estão procurando emprego. Conheces suas necessidades, preocupações e responsabilidades. Abre oportunidades dignas, fortalece a esperança e concede sabedoria durante essa procura. Que não faltem alimento, apoio e pessoas dispostas a ajudar. Sustenta cada família enquanto uma nova oportunidade não chega. Em nome de Jesus, amém."
  },
  {
    "title": "Oração para controlar a raiva",
    "category": "Relacionamentos",
    "subtitle": "Respondendo com calma e respeito",
    "verse": "Provérbios 15:1",
    "text": "Pai celestial, ajuda-me a controlar minha raiva e pensar antes de falar. Não permitas que o impulso me leve a machucar pessoas que amo. Dá-me equilíbrio para enfrentar situações difíceis sem agir com violência ou desprezo. Ensina-me a conversar com calma, reconhecer meus erros e procurar soluções com respeito. Em nome de Jesus, amém."
  },
  {
    "title": "Oração por esperança em tempos difíceis",
    "category": "Momentos difíceis",
    "subtitle": "Renovando a esperança",
    "verse": "Romanos 15:13",
    "text": "Senhor, quando os problemas parecerem maiores do que minhas forças, renova minha esperança. Ajuda-me a enxergar possibilidades mesmo nos dias difíceis. Que eu não perca a confiança em Teu cuidado e encontre forças para continuar. Coloca em meu caminho pessoas que possam me apoiar e ensina-me a permanecer firme na fé. Em nome de Jesus, amém."
  },
  {
    "title": "Oração por um lar abençoado",
    "category": "Família",
    "subtitle": "Cultivando paz e acolhimento em casa",
    "verse": "Salmos 127:1",
    "text": "Senhor, abençoa minha casa e todos que vivem nela. Que nosso lar seja um lugar de respeito, proteção, união e amor. Ajuda-nos a resolver os conflitos com diálogo e a cultivar bons hábitos. Que nunca faltem alimento, solidariedade e gratidão. Que nossas atitudes honrem Teu nome dentro e fora de casa. Em nome de Jesus, amém."
  },
  {
    "title": "Oração antes de dormir com gratidão",
    "category": "Gratidão",
    "subtitle": "Encerrando o dia com reconhecimento",
    "verse": "Salmos 92:1-2",
    "text": "Meu Deus, obrigado por me acompanhar durante mais este dia. Agradeço pelas conquistas, pelos aprendizados e também pelas dificuldades que me ensinaram a crescer. Perdoa minhas falhas e ajuda-me a fazer melhor amanhã. Entrego minha família e meu descanso em Tuas mãos. Que eu termine este dia com o coração agradecido e em paz. Em nome de Jesus, amém."
  },
  {
    "title": "Oração por coragem para testemunhar a fé",
    "category": "Fé e evangelismo",
    "subtitle": "Compartilhando a fé com amor e respeito",
    "verse": "Romanos 1:16",
    "text": "Senhor Jesus, dá-me coragem para demonstrar minha fé por meio das palavras e das atitudes. Ajuda-me a falar do Teu amor com respeito, humildade e sabedoria. Que minha maneira de viver seja um bom testemunho e que eu saiba acolher aqueles que precisam de esperança. Afasta de mim a vergonha e ensina-me a agir sempre com amor. Em nome de Jesus, amém."
  },
  {
    "title": "Oração por libertação de maus hábitos",
    "category": "Transformação",
    "subtitle": "Buscando mudança e perseverança",
    "verse": "João 8:36",
    "text": "Senhor meu Deus, reconheço que existem hábitos e atitudes que preciso mudar. Dá-me força para abandonar aquilo que prejudica minha vida e me afasta dos Teus ensinamentos. Ajuda-me a vencer cada dificuldade com perseverança, disciplina e fé. Coloca pessoas boas ao meu redor e guia-me para escolhas que produzam bons frutos. Em nome de Jesus, amém."
  },
  {
    "title": "Oração por proteção dos filhos",
    "category": "Família",
    "subtitle": "Entregando os filhos aos cuidados de Deus",
    "verse": "Salmos 127:3-4",
    "text": "Pai amado, entrego meus filhos aos Teus cuidados. Protege seus caminhos, suas amizades, seus estudos e suas decisões. Dá-lhes sabedoria para reconhecer o que é bom e coragem para rejeitar o que pode prejudicá-los. Ajuda-me a orientá-los com amor, paciência e responsabilidade. Que cresçam com saúde, caráter e fé. Em nome de Jesus, amém."
  },
  {
    "title": "Oração por discernimento espiritual",
    "category": "Vida cristã",
    "subtitle": "Aprendendo a reconhecer o que é correto",
    "verse": "Hebreus 5:14",
    "text": "Senhor, concede-me discernimento para distinguir o que é correto daquilo que pode me afastar da Tua vontade. Ajuda-me a não agir apenas pelas emoções ou pelas aparências. Ensina-me a examinar minhas escolhas à luz da Tua Palavra e a buscar sabedoria antes de tomar decisões. Que meu coração permaneça atento à Tua orientação. Em nome de Jesus, amém."
  },
  {
    "title": "Oração por consolo no luto",
    "category": "Momentos difíceis",
    "subtitle": "Pedindo consolo em meio à saudade",
    "verse": "Mateus 5:4",
    "text": "Deus de amor, aproxima-Te de todos que estão sofrendo pela perda de alguém querido. Conheces a saudade, as lágrimas e a dor que muitas vezes não conseguimos expressar. Concede consolo, força e apoio por meio de pessoas amorosas. Ajuda cada coração a atravessar esse período no seu próprio tempo, sem perder a esperança. Em nome de Jesus, amém."
  },
  {
    "title": "Oração por uma vida de honestidade",
    "category": "Caráter",
    "subtitle": "Escolhendo a verdade em todas as situações",
    "verse": "Provérbios 10:9",
    "text": "Senhor, ajuda-me a viver com honestidade em todas as áreas da minha vida. Que minhas palavras sejam verdadeiras e minhas atitudes corretas, mesmo quando ninguém estiver olhando. Livra-me da mentira, da injustiça e de qualquer vantagem conquistada de maneira errada. Dá-me coragem para escolher o caminho certo e assumir minhas responsabilidades. Em nome de Jesus, amém."
  },
  {
    "title": "Oração por renovação espiritual",
    "category": "Fé",
    "subtitle": "Renovando a comunhão com Deus",
    "verse": "Salmos 51:10",
    "text": "Pai celestial, renova meu coração e fortalece minha comunhão contigo. Ajuda-me a deixar para trás atitudes que prejudicam minha caminhada espiritual. Desperta em mim o desejo de conhecer melhor Tua Palavra, orar com sinceridade e praticar Teus ensinamentos. Que minha fé amadureça e minhas atitudes demonstrem uma verdadeira transformação. Em nome de Jesus, amém."
  },
  {
    "title": "Oração para entregar o futuro a Deus",
    "category": "Confiança em Deus",
    "subtitle": "Confiando os próximos passos ao Senhor",
    "verse": "Jeremias 29:11",
    "text": "Senhor meu Deus, entrego meu futuro em Tuas mãos. Não conheço todos os caminhos que estão diante de mim, mas desejo caminhar com fé e responsabilidade. Ajuda-me a planejar sem esquecer de confiar, trabalhar sem perder a esperança e enfrentar as incertezas sem desanimar. Que minhas escolhas estejam alinhadas com Teus ensinamentos. Conduze meus passos e prepara meu coração para cada nova etapa. Em nome de Jesus, amém."
  }
];

const search = document.querySelector("#prayerSearch");
const list = document.querySelector("#prayerList");
const filters = document.querySelector("#prayerFilters");
let active = "Todas";
const categories = ["Todas", ...new Set(prayers.map(prayer => prayer.category))];
filters.innerHTML = categories.map(category => `<button class="filter-button${category === "Todas" ? " active" : ""}" type="button" data-filter="${category}">${category}</button>`).join("");

function render() {
  const term = search.value.trim().toLocaleLowerCase("pt-BR");
  const matches = prayers.filter(prayer =>
    (active === "Todas" || prayer.category === active) &&
    [prayer.title, prayer.subtitle, prayer.category, prayer.verse, prayer.text]
      .join(" ").toLocaleLowerCase("pt-BR").includes(term)
  );
  if (!matches.length) {
    list.innerHTML = '<p class="study-disclaimer">Nenhuma oração encontrada. Tente outro termo ou categoria.</p>';
    return;
  }
  list.innerHTML = matches.map(prayer => `<details class="study-item prayer-item" id="oracao-${prayer.title.normalize("NFD").replace(/[\\u0300-\\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-")}"><summary><span class="study-number">🙏</span><span><span class="study-title">${prayer.title}</span><span class="study-subtitle">${prayer.subtitle}</span></span></summary><div class="study-body"><span class="prayer-category">${prayer.category}</span><h3>Referência para reflexão</h3><p>${prayer.verse}</p><h3>Oração</h3><p class="prayer-text">${prayer.text}</p><button class="copy-prayer" type="button">Copiar oração</button><div class="pv-insertion" data-prayer="${prayers.indexOf(prayer)}"></div></div></details>`).join("");
  list.querySelectorAll(".pv-insertion").forEach(node=>{const prayer=matches[Number(node.dataset.prayer)];window.PalavraViva.addControls(node,{type:"Oração",id:"oracao-"+prayer.title.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]+/g,"-"),title:prayer.title,subtitle:prayer.verse,text:prayer.text});});
  list.querySelectorAll(".copy-prayer").forEach((button, index) => button.addEventListener("click", async () => {
    const prayer = matches[index];
    try {
      await navigator.clipboard.writeText(prayer.title + "\\n\\n" + prayer.text);
      button.textContent = "Oração copiada!";
    } catch {
      button.textContent = "Selecione e copie o texto";
    }
  }));
}

search.addEventListener("input", render);
filters.addEventListener("click", event => {
  const button = event.target.closest(".filter-button");
  if (!button) return;
  active = button.dataset.filter;
  filters.querySelectorAll(".filter-button").forEach(item => item.classList.toggle("active", item === button));
  render();
});
render();
