export type CityId = "paris" | "london" | "lisbon" | "brazil";

export type LinkKind = "maps" | "site" | "tickets";

export type TripLink = {
  kind: LinkKind;
  href: string;
  label?: string;
};

export type Stop = {
  time: string;
  title: string;
  text?: string;
  bullets?: string[];
  note?: string;
  optional?: boolean;
  links?: TripLink[];
};

export type WayBack = {
  route: string;
  tips?: string[];
  link?: TripLink;
};

export type Day = {
  id: string;
  date: string;
  dayNumber: number;
  weekday: string;
  cities: CityId[];
  title: string;
  goal?: string;
  stops: Stop[];
  wayBack?: WayBack;
  tip?: string;
};

export type ChecklistGroup = {
  title: string;
  items: string[];
};

export type Stay = {
  name: string;
  address: string;
  checkIn: string;
  checkOut: string;
};

export type City = {
  id: Exclude<CityId, "brazil">;
  name: string;
  localName: string;
  flag: string;
  tagline: string;
  period: string;
  stays: Stay[];
  intro: string;
  dayIds: string[];
  highlights: { name: string; when: string; detail: string; href: string }[];
  highlightsTitle: string;
  checklist: ChecklistGroup[];
  closingNotes: string[];
};

export type Leg = {
  id: string;
  date: string;
  mode: "flight" | "train";
  from: { code: string; place: string; time: string };
  to: { code: string; place: string; time: string };
  carrier: string;
  details: string[];
  cities: [CityId, CityId];
};

export const maps = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

const directions = (origin: string, destination: string, mode: "transit" | "driving" = "transit") =>
  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&travelmode=${mode}`;

export const trip = {
  title: "Eurotrip de Natal",
  year: 2026,
  period: "18 a 31 de dezembro de 2026",
  travelers: ["Gustavo Lima", "Mylena Lima", "Paloma Ribeiro"],
  departureISO: "2026-12-18T20:40:00-03:00",
  route: ["GRU", "CDG", "STP", "LIS", "CDG", "GRU"],
};

const PARIS_HOTEL = "11 Rue Lorget, 93200 Saint-Denis, França";
const LONDON_HOTEL = "57 Cricklewood Broadway, London NW2 3JX, Reino Unido";
const LISBON_HOTEL_1 = "Rua dos Anjos 12, 1150-037 Lisboa, Portugal";
const LISBON_HOTEL_2 = "Rua Natércia Freire 2, 1500-910 Lisboa, Portugal";

export const cities: City[] = [
  {
    id: "paris",
    name: "Paris",
    localName: "Paris",
    flag: "🇫🇷",
    tagline: "Natal encantado 🎄",
    period: "19 a 24/12",
    stays: [
      {
        name: "Airbnb · Appartement paisible à deux pas de Paris",
        address: "11 Rue Lorget, 93200 Saint-Denis, França",
        checkIn: "Sáb, 19/12 · 14h (combinado)",
        checkOut: "Qui, 24/12 · até 11h",
      },
    ],
    intro:
      "Cinco dias de Paris vestida para o Natal: Torre Eiffel iluminada, missa no Sacré-Cœur e um domingo corrido entre Montmartre, Primark e Champs-Élysées, a pirâmide do Louvre, a Capela da Medalha Milagrosa, Versalhes inteiro e a Disney para fechar.",
    dayIds: ["2026-12-18", "2026-12-19", "2026-12-20", "2026-12-21", "2026-12-22", "2026-12-23"],
    highlightsTitle: "Pubs para fechar a noite",
    highlights: [
      {
        name: "The Green Linnet",
        when: "Seg, 21/12",
        detail: "Pub irlandês perto de Châtelet, depois do centro histórico.",
        href: maps("The Green Linnet, 8 Avenue Victoria, 75004 Paris"),
      },
      {
        name: "The Bowler",
        when: "Dom, 20/12",
        detail: "Pub inglês perto da Champs-Élysées, depois da feira de Natal.",
        href: maps("The Bowler pub, 13 Rue d'Artois, 75008 Paris"),
      },
    ],
    checklist: [
      {
        title: "Ingressos e atrações",
        items: [
          "Comprar ingressos da Disneyland Paris (Disneyland Park)",
          "Reservar Versalhes: palácio + domínio do Trianon",
          "Ver se precisa de ingresso antecipado para o Arco do Triunfo",
          "Conferir regras de entrada e reservas da Notre-Dame",
          "Confirmar os horários da Capela da Medalha Milagrosa para 21/12",
        ],
      },
      {
        title: "Natal e compras",
        items: [
          "Confirmar funcionamento do mercado de Natal das Tuileries",
          "Confirmar a feira de Natal da Champs-Élysées",
          "Ver a decoração de 2026 das Galeries Lafayette",
          "Confirmar endereço, horário e trajeto até a Primark do Qwartz",
        ],
      },
      {
        title: "Transporte e hospedagem",
        items: [
          "Instalar o app Île-de-France Mobilités e comprar os tickets do aeroporto (ônibus 9517 + metrô)",
          "Planejar rotas de metrô e RER a partir de Saint-Denis",
          "Confirmar com o anfitrião (HostnFly) o check-in às 14h em 19/12",
          "Conferir na véspera o RER D das 6h de 24/12 (Saint-Denis → Gare du Nord)",
          "Deixar malas e documentos prontos antes de sair para a Disney (23/12)",
        ],
      },
    ],
    closingNotes: [
      "Disney e Versalhes ocupam o dia inteiro: nada de pub nessas noites.",
      "O dia 20 é o mais corrido. Se a Primark esticar, pule o terraço do Arco e vá direto para a Champs-Élysées.",
      "A Disney ficou na véspera do Eurostar: volte direto do parque, porque a saída do dia 24 é às 5h45.",
      "Horários de inverno, feiras e decorações de 2026 devem ser confirmados nos sites oficiais.",
    ],
  },
  {
    id: "london",
    name: "Londres",
    localName: "London",
    flag: "🇬🇧",
    tagline: "Pré-réveillon 🤩",
    period: "24 a 26/12",
    stays: [
      {
        name: "The Windmill Hotel · Quarto Família",
        address: "57 Cricklewood Broadway, Londres, NW2 3JX, Reino Unido",
        checkIn: "Qui, 24/12 · das 15h às 22h",
        checkOut: "Sáb, 26/12 · até 11h",
      },
    ],
    intro:
      "Três dias de Londres no auge das festas. Véspera de Natal entre mercados, Natal a pé por Westminster (sem metrô!) e Boxing Day em Covent Garden antes do voo noturno para Lisboa.",
    dayIds: ["2026-12-24", "2026-12-25", "2026-12-26"],
    highlightsTitle: "Mercados de Natal no caminho",
    highlights: [
      {
        name: "Borough Market",
        when: "Qui, 24/12",
        detail: "Gastronomia. Na véspera fecha às 15h.",
        href: "https://boroughmarket.org.uk/",
      },
      {
        name: "Southbank Winter Market",
        when: "Qui, 24/12",
        detail: "Barraquinhas à beira do Tâmisa, ao lado da London Eye.",
        href: "https://www.southbankcentre.co.uk/",
      },
      {
        name: "Covent Garden",
        when: "Sáb, 26/12",
        detail: "Mercado coberto e a árvore de Natal mais fotogênica.",
        href: "https://www.coventgarden.london/",
      },
      {
        name: "Leicester Square",
        when: "Sáb, 26/12",
        detail: "Feira pequena, boa para as últimas lembranças.",
        href: maps("Leicester Square, London"),
      },
    ],
    checklist: [
      {
        title: "Entrada no Reino Unido",
        items: [
          "Solicitar a ETA (autorização eletrônica) do Reino Unido para os três",
          "Eurostar 9009 às 7h32: estar na Gare du Nord às 6h32 (portões fecham às 7h02)",
        ],
      },
      {
        title: "Reservas e ingressos",
        items: [
          "Organizar guarda-volumes para as malas no dia 24 (check-in só a partir das 15h)",
          "Avisar o Windmill que o check-in será depois das 17h (a recepção fecha às 17h)",
          "Confirmar horário do Borough Market em 24/12",
          "Reservar o almoço de Natal (25/12)",
          "Reservar guarda-volumes perto da Liverpool Street para 26/12",
        ],
      },
      {
        title: "Transporte",
        items: [
          "Planejar trajeto St Pancras → Cricklewood",
          "Planejar a ida e a volta do dia 25 sem transporte público (a pé ou Santander Cycles)",
          "Comprar o Stansted Express de 26/12 e conferir os horários do Boxing Day",
          "Fazer o check-in online da Ryanair (FR 1080) e conferir a franquia de bagagem",
        ],
      },
    ],
    closingNotes: [
      "25/12 não tem metrô, trem nem ônibus. A ida e a volta são a pé ou de bicicleta.",
      "British Museum e Natural History Museum fecham de 24 a 26/12.",
      "Londres está 1h atrás de Paris. Ajuste o relógio ao desembarcar do Eurostar.",
      "Na Ryanair, passaporte brasileiro precisa passar no balcão de check-in para conferir os documentos antes da segurança, mesmo com o cartão de embarque no celular.",
    ],
  },
  {
    id: "lisbon",
    name: "Lisboa",
    localName: "Lisboa",
    flag: "🇵🇹",
    tagline: "Réveillon 🥂",
    period: "26 a 31/12",
    stays: [
      {
        name: "O Elétrico Guesthouse · Quarto triplo",
        address: "Rua dos Anjos 12, 1º Dto, 1150-037 Lisboa, Portugal",
        checkIn: "Sáb, 26/12 · chegada perto da meia-noite",
        checkOut: "Seg, 28/12 · até 11h",
      },
      {
        name: "Ola Lisbon Benfica · Apartamento",
        address: "Rua Natércia Freire 2, 1A, São Domingos de Benfica, 1500-910 Lisboa, Portugal",
        checkIn: "Seg, 28/12 · a partir das 15h",
        checkOut: "Qui, 31/12 · até 12h",
      },
    ],
    intro:
      "A despedida do ano entre azulejos, miradouros e pastéis de nata. Um bate e volta a Fátima, Batalha, Nazaré e Óbidos, um dia em Belém, Alfama ao som do fado e um brinde antecipado antes do voo de volta.",
    dayIds: ["2026-12-27", "2026-12-28", "2026-12-29", "2026-12-30", "2026-12-31"],
    highlightsTitle: "Para provar em Lisboa",
    highlights: [
      {
        name: "Pastéis de Belém",
        when: "Ter, 29/12",
        detail: "O pastel de nata original, desde 1837. A fila anda rápido.",
        href: "https://pasteisdebelem.pt/",
      },
      {
        name: "Ginjinha de Óbidos",
        when: "Seg, 28/12",
        detail: "Servida num copinho de chocolate, que se come depois.",
        href: maps("Óbidos, Portugal"),
      },
      {
        name: "Ginjinha Sem Rival",
        when: "Dom, 27/12",
        detail: "Licor de ginja no copinho, no Rossio.",
        href: maps("A Ginjinha Sem Rival, Rua das Portas de Santo Antão 7, Lisboa"),
      },
      {
        name: "Bifana e bolo-rei",
        when: "Qualquer dia",
        detail: "O sanduíche de porco das tascas e o bolo típico das festas.",
        href: maps("Confeitaria Nacional, Praça da Figueira, Lisboa"),
      },
    ],
    checklist: [
      {
        title: "Passeios e ingressos",
        items: [
          "Confirmar a reserva da Vision Tours (Fátima, 28/12) e salvar o voucher",
          "Separar euros para o ingresso do Mosteiro da Batalha (não incluso no passeio)",
          "Comprar Mosteiro dos Jerónimos (29/12)",
          "Comprar Castelo de São Jorge (30/12)",
          "Reservar o jantar com fado em Alfama (30/12, às 20h)",
        ],
      },
      {
        title: "Transporte",
        items: [
          "Carregar o cartão Navegante (metrô e elétrico)",
          "Comprar o cartão Navegante no aeroporto na chegada (26/12): o metrô fecha à 1h",
          "Testar o trajeto até a Praça dos Restauradores na véspera do passeio",
          "Transfer ao aeroporto reservado (Tour de Lisboa): busca em 31/12 entre 1h05 e 1h35",
        ],
      },
      {
        title: "Hospedagens",
        items: [
          "O Elétrico: fazer o registro online e avisar a chegada perto da meia-noite (até 72h antes)",
          "O Elétrico: combinar a guarda das malas em 28/12 e como retirá-las depois das 18h",
          "Ola Lisbon: avisar a chegada por volta das 19h30 de 28/12",
          "Separar euros para a taxa municipal das duas hospedagens",
        ],
      },
      {
        title: "Antes de voltar",
        items: [
          "Fazer o check-in online do voo LIS → CDG → GRU",
          "Malas prontas e documentos separados na noite de 30/12",
          "Guardar espaço na mala para os presentes",
        ],
      },
    ],
    closingNotes: [
      "Segunda-feira é dia de folga em muitos museus de Lisboa (Jerónimos, Torre de Belém, Azulejo). Por isso o passeio a Fátima no dia 28 caiu bem.",
      "Lisboa é toda em ladeiras e pedra portuguesa: tênis com boa sola, principalmente com chuva.",
      "O metrô fecha à 1h e só abre às 6h30. Na madrugada de 31/12 o transfer já está reservado.",
      "São duas hospedagens: a O Elétrico, perto do Intendente, até 28/12, e o apartamento ao lado do Estádio da Luz até o fim. A estação Colégio Militar/Luz (linha azul) fica a uns 8 minutos a pé.",
    ],
  },
];

export const legs: Leg[] = [
  {
    id: "gru-cdg",
    date: "Sex, 18/12",
    mode: "flight",
    from: { code: "GRU", place: "São Paulo · Guarulhos", time: "20:40" },
    to: { code: "CDG", place: "Paris · Charles de Gaulle", time: "11:50" },
    carrier: "Voo noturno",
    details: ["Chegada no sábado, 19/12", "Paris está 4h à frente de Brasília"],
    cities: ["brazil", "paris"],
  },
  {
    id: "par-lon",
    date: "Qui, 24/12",
    mode: "train",
    from: { code: "PNO", place: "Paris · Gare du Nord", time: "07:32" },
    to: { code: "STP", place: "Londres · St Pancras", time: "09:00" },
    carrier: "Eurostar 9009",
    details: ["Estar no embarque às 6h32. Portões fecham às 7h02", "Imigração britânica é feita ainda em Paris"],
    cities: ["paris", "london"],
  },
  {
    id: "lon-lis",
    date: "Sáb, 26/12",
    mode: "flight",
    from: { code: "STN", place: "Londres · Stansted", time: "20:55" },
    to: { code: "LIS", place: "Lisboa · Humberto Delgado", time: "23:45" },
    carrier: "Ryanair FR 1080",
    details: ["2h50 de voo, mesmo fuso", "Documentos conferidos no balcão antes da segurança"],
    cities: ["london", "lisbon"],
  },
  {
    id: "lis-gru",
    date: "Qui, 31/12",
    mode: "flight",
    from: { code: "LIS", place: "Lisboa", time: "05:30" },
    to: { code: "GRU", place: "Volta ao Brasil", time: "via CDG" },
    carrier: "Conexão em Paris",
    details: ["Transfer busca entre 1h05 e 1h35", "Saída do Espaço Schengen é na conexão em Paris"],
    cities: ["lisbon", "brazil"],
  },
];

export const days: Day[] = [
  {
    id: "2026-12-18",
    date: "18/12",
    dayNumber: 18,
    weekday: "Sexta-feira",
    cities: ["brazil", "paris"],
    title: "Embarque em Guarulhos",
    goal: "Sair de casa com tudo conferido e tentar dormir no voo para chegar inteiro em Paris.",
    stops: [
      {
        time: "17h30",
        title: "Chegada ao GRU",
        text: "Voo internacional: chegar com 3h de antecedência para despacho e imigração.",
        bullets: [
          "Passaportes, seguro-viagem e comprovantes das hospedagens à mão.",
          "Casaco na bagagem de mão: CDG em dezembro faz perto de 5 °C.",
        ],
        links: [{ kind: "maps", href: maps("Aeroporto Internacional de Guarulhos GRU") }],
      },
      {
        time: "20h40",
        title: "Decolagem GRU → CDG",
        text: "Jantar a bordo, máscara de dormir e relógio já no horário de Paris (+4h).",
      },
    ],
  },
  {
    id: "2026-12-19",
    date: "19/12",
    dayNumber: 19,
    weekday: "Sábado",
    cities: ["paris"],
    title: "Chegada, Torre Eiffel e feira de Natal",
    goal: "Primeiro contato com Paris sem exagerar depois da viagem.",
    stops: [
      {
        time: "11h50",
        title: "Pouso em Charles de Gaulle",
        text: "Imigração e malas. Depois, o caminho mais barato até Saint-Denis: ônibus expresso e metrô, uns 4,60 € por pessoa (≈ 14 € para os três).",
        bullets: [
          "Comprar antes, no app Île-de-France Mobilités: 1 ticket Bus-Tram (2,05 €) e 1 ticket Metrô-Trem-RER (2,55 €) por pessoa.",
          "Se desembarcar no Terminal 1 ou 2, pegue o CDGVAL (trem interno, grátis) até Terminal 3 – Roissypôle.",
        ],
        links: [
          { kind: "maps", label: "Rota até a hospedagem", href: directions("Roissypôle, Aéroport Paris-Charles de Gaulle", PARIS_HOTEL) },
          { kind: "site", label: "Bus 9517", href: "https://www.bonjour-ratp.fr/lignes-bus/transdev-express-roissy-ligne-9517-c02835/" },
        ],
      },
      {
        time: "≈ 13h",
        title: "Ônibus 9517 até Saint-Denis Pleyel",
        text: "Sai de Roissypôle (Terminal 3) e leva de 45 a 55 minutos até Saint-Denis Pleyel. Vale o ticket Bus-Tram.",
        links: [{ kind: "maps", label: "Roissypôle", href: maps("Roissypôle gare routière, Aéroport Charles de Gaulle") }],
      },
      {
        time: "≈ 14h",
        title: "Metrô 13 até Saint-Denis – Porte de Paris",
        text: "Atravessar a pé até a estação Carrefour Pleyel (linha 13, uns 5 minutos) e descer uma estação depois, em Saint-Denis – Porte de Paris. Dali são uns 4 minutos a pé até a Rue Lorget.",
        note: "O ticket do ônibus não vale no metrô: use o ticket Metrô-Trem-RER aqui.",
        links: [
          { kind: "maps", label: "Porte de Paris → hospedagem", href: directions("Saint-Denis Porte de Paris métro", PARIS_HOTEL) },
          { kind: "site", label: "RATP", href: "https://www.ratp.fr/" },
        ],
      },
      {
        time: "14h30",
        title: "Check-in em Saint-Denis",
        text: "Appartement paisible à deux pas de Paris, 11 Rue Lorget. Malas, almoço por perto e descanso antes de sair.",
        links: [{ kind: "maps", href: maps(PARIS_HOTEL) }],
      },
      {
        time: "16h30",
        title: "Trocadéro e Torre Eiffel",
        text: "A melhor vista da torre é do Trocadéro. Depois, descer caminhando até o Champ de Mars e esperar acender.",
        note: "Não precisa subir hoje: a prioridade é a foto e a torre iluminada.",
        links: [
          { kind: "maps", label: "Trocadéro", href: maps("Place du Trocadéro, Paris") },
          { kind: "site", label: "Torre Eiffel", href: "https://www.toureiffel.paris/" },
        ],
      },
      {
        time: "18h",
        title: "Mercado de Natal das Tuileries",
        text: "Barraquinhas, vin chaud, comidinhas típicas e decoração. Jantar por lá mesmo.",
        note: "Confirmar a programação oficial para 19/12.",
        links: [{ kind: "maps", href: maps("Jardin des Tuileries Marché de Noël, Paris") }],
      },
    ],
    wayBack: {
      route: "Do mercado das Tuileries: metrô 1 na estação Tuileries até Champs-Élysées – Clemenceau (2 estações) e troca para a linha 13 até Saint-Denis – Porte de Paris. Uns 35 minutos no total, mais 4 a pé.",
      tips: [
        "Na linha 13, pegue sempre a direção Saint-Denis – Université. A outra ponta (Les Courtilles) vai para Asnières e não passa em Saint-Denis.",
        "Um ticket Metrô-Trem-RER (2,55 €) vale a viagem inteira, com as baldeações, desde que você não saia das catracas.",
        "Comprem um cartão Navigo Easy (2 €) ou usem o app Île-de-France Mobilités no celular para carregar os tickets.",
      ],
      link: { kind: "maps", label: "Rota de transporte", href: directions("Jardin des Tuileries, Paris", PARIS_HOTEL) },
    },
    tip: "Cansaço bateu? Fique só na Torre Eiffel e deixe as Tuileries para outra noite.",
  },
  {
    id: "2026-12-20",
    date: "20/12",
    dayNumber: 20,
    weekday: "Domingo",
    cities: ["paris"],
    title: "Missa no Sacré-Cœur, Primark e Champs-Élysées",
    goal: "Domingo começando em Montmartre com a missa das 11h e terminando na Champs-Élysées iluminada.",
    stops: [
      {
        time: "9h30",
        title: "Montmartre",
        text: "Place du Tertre, as ruelas de pedra e a vista do alto da colina antes de encher. Pausa para um café.",
        links: [{ kind: "maps", href: maps("Place du Tertre, Montmartre, Paris") }],
      },
      {
        time: "11h",
        title: "Missa no Sacré-Cœur",
        text: "Missa dominical na basílica, com o grande órgão. Entrada livre, sem reserva. Dura cerca de 1h15.",
        note: "Chegue uns 20 minutos antes para sentar. Domingo também tem missa às 7h, 18h e 22h.",
        links: [
          { kind: "site", label: "Horários das missas", href: "https://www.sacre-coeur-montmartre.com/messes-et-prieres/messes-confessions-et-offices/messes/" },
          { kind: "maps", href: maps("Basilique du Sacré-Cœur de Montmartre") },
        ],
      },
      { time: "12h30", title: "Almoço em Montmartre" },
      {
        time: "13h45",
        title: "Primark no Qwartz",
        text: "Reserve de 2 a 3 horas com o trajeto. Fica ao norte, perto de Saint-Denis.",
        note: "É domingo: confirme o horário da Primark e do Qwartz para 20/12 antes de ir.",
        links: [{ kind: "maps", href: maps("Primark Qwartz, 4 Boulevard Gallieni, Villeneuve-la-Garenne") }],
      },
      {
        time: "17h30",
        title: "Arco do Triunfo",
        text: "A praça já iluminada e, se der tempo, a subida ao terraço para ver a Champs-Élysées de cima.",
        links: [
          { kind: "tickets", href: "https://www.paris-arc-de-triomphe.fr/" },
          { kind: "maps", href: maps("Arc de Triomphe, Paris") },
        ],
      },
      {
        time: "18h30",
        title: "Champs-Élysées e feira de Natal",
        text: "A avenida com a iluminação de Natal, as vitrines, doces e bebidas quentes.",
        links: [
          { kind: "maps", label: "Champs-Élysées", href: maps("Avenue des Champs-Élysées, Paris") },
          { kind: "maps", label: "Feira de Natal", href: maps("Marché de Noël Champs-Élysées, Paris") },
        ],
      },
      {
        time: "20h30",
        title: "The Bowler",
        text: "Uma bebida para fechar o dia. Amanhã o dia começa às 9h30 no Palais-Royal.",
        links: [{ kind: "maps", href: maps("The Bowler pub, 13 Rue d'Artois, 75008 Paris") }],
      },
    ],
    wayBack: {
      route: "Do The Bowler: 8 minutos a pé até a estação Miromesnil e linha 13 direto até Saint-Denis – Porte de Paris, sem baldeação. Uns 25 minutos.",
      tips: [
        "Na linha 13, pegue sempre a direção Saint-Denis – Université. A outra ponta (Les Courtilles) vai para Asnières e não passa em Saint-Denis.",
        "Domingo à noite o metrô vai até perto da 1h, mas com intervalos maiores.",
      ],
      link: { kind: "maps", label: "Rota de transporte", href: directions("The Bowler pub, 13 Rue d'Artois, 75008 Paris", PARIS_HOTEL) },
    },
    tip: "Se a Primark estiver fechada no domingo, use a tarde para mais Montmartre e chegue antes à Champs-Élysées.",
  },
  {
    id: "2026-12-21",
    date: "21/12",
    dayNumber: 21,
    weekday: "Segunda-feira",
    cities: ["paris"],
    title: "Louvre, Medalha Milagrosa e Notre-Dame",
    goal: "A pirâmide do Louvre por fora, a Capela da Medalha Milagrosa, a catedral e Paris decorada para o Natal.",
    stops: [
      {
        time: "9h30",
        title: "Palais-Royal",
        text: "O jardim e as colunas listradas de Buren, ainda vazios de manhã. Gratuito.",
        links: [{ kind: "maps", href: maps("Jardin du Palais-Royal, Paris") }],
      },
      {
        time: "10h",
        title: "Pirâmide e arredores do Louvre",
        text: "Sem entrar no museu: fotos na pirâmide, a Cour Carrée e o Arco do Carrossel, com o Jardim das Tuileries logo à frente.",
        links: [{ kind: "maps", href: maps("Pyramide du Louvre, Paris") }],
      },
      {
        time: "11h",
        title: "Capela da Medalha Milagrosa",
        text: "Atravessar o Sena pela Pont Royal e seguir pela Rue du Bac (uns 15 minutos a pé). A capela das aparições de Nossa Senhora a Santa Catarina Labouré, onde está o corpo incorrupto da santa. Entrada gratuita.",
        bullets: [
          "Aberta das 7h45 às 13h e das 14h30 às 19h.",
          "Missas na segunda: 8h, 10h30, 12h30 e 15h30. Dá para ficar para a das 12h30 e almoçar depois.",
          "Na lojinha do pátio vendem as medalhas, bentas, para levar de lembrança.",
        ],
        links: [
          { kind: "site", href: "https://www.medaillemiraculeuse.org/fr/" },
          { kind: "maps", href: maps("Chapelle Notre-Dame de la Médaille Miraculeuse, 140 Rue du Bac, 75007 Paris") },
        ],
      },
      {
        time: "12h",
        title: "Almoço em Saint-Germain",
        text: "Brasserie pela Rue du Bac ou em Saint-Germain-des-Prés. Croque-monsieur ou sopa de cebola. O Le Bon Marché fica do lado da capela.",
      },
      {
        time: "13h30",
        title: "Notre-Dame de Paris",
        text: "Île de la Cité, fachada, interior (se disponível) e margens do Sena.",
        links: [
          { kind: "site", href: "https://www.notredamedeparis.fr/" },
          { kind: "maps", href: maps("Cathédrale Notre-Dame de Paris") },
        ],
      },
      {
        time: "15h30",
        title: "Place Vendôme",
        text: "Parada curta para fotos da coluna e da decoração.",
        links: [{ kind: "maps", href: maps("Place Vendôme, Paris") }],
      },
      {
        time: "16h30",
        title: "Galeries Lafayette Haussmann",
        text: "A cúpula, a árvore de Natal de 2026, as vitrines e o terraço (se aberto).",
        links: [
          { kind: "site", href: "https://haussmann.galerieslafayette.com/" },
          { kind: "maps", href: maps("Galeries Lafayette Haussmann, 40 Boulevard Haussmann, Paris") },
        ],
      },
      {
        time: "19h",
        title: "The Green Linnet",
        text: "Pub irlandês no centro para fechar o dia.",
        links: [{ kind: "maps", href: maps("The Green Linnet, 8 Avenue Victoria, 75004 Paris") }],
      },
    ],
    wayBack: {
      route: "Do The Green Linnet: estação Châtelet, linha 14 até Saint-Lazare (2 estações) e troca para a linha 13 até Saint-Denis – Porte de Paris. Uns 35 minutos.",
      tips: [
        "Na linha 13, pegue sempre a direção Saint-Denis – Université. A outra ponta (Les Courtilles) vai para Asnières e não passa em Saint-Denis.",
        "O RER D também vai de Châtelet a Saint-Denis, mas deixa mais longe (15 minutos a pé). À noite, o metrô é melhor.",
      ],
      link: { kind: "maps", label: "Rota de transporte", href: directions("Châtelet, Paris", PARIS_HOTEL) },
    },
  },
  {
    id: "2026-12-22",
    date: "22/12",
    dayNumber: 22,
    weekday: "Terça-feira",
    cities: ["paris"],
    title: "Palácio de Versalhes completo",
    goal: "Palácio, jardins, Grand e Petit Trianon e o Hameau de la Reine.",
    stops: [
      {
        time: "7h30",
        title: "Trem até Versailles Château–Rive Gauche",
        text: "Troca para o RER C no centro e mais 10 a 15 minutos a pé até a entrada. Conte 1h a 1h15 de Saint-Denis.",
        links: [
          { kind: "maps", label: "Rota até Versalhes", href: directions(PARIS_HOTEL, "Château de Versailles") },
        ],
      },
      {
        time: "9h",
        title: "Palácio principal",
        bullets: ["Apartamentos reais.", "Galeria dos Espelhos.", "Salões cerimoniais."],
        links: [
          { kind: "tickets", href: "https://en.chateauversailles.fr/" },
          { kind: "maps", href: maps("Château de Versailles") },
        ],
      },
      { time: "11h45", title: "Almoço rápido" },
      {
        time: "12h30",
        title: "Jardins e domínio do Trianon",
        bullets: ["Jardins de Versalhes.", "Grand Trianon.", "Petit Trianon.", "Hameau de la Reine."],
        note: "Em dezembro algumas áreas fecham mais cedo. Confirme antes.",
        links: [{ kind: "maps", href: maps("Petit Trianon, Versailles") }],
      },
      {
        time: "16h30",
        title: "Volta a Paris",
        text: "Jantar perto da hospedagem e descanso.",
      },
    ],
    wayBack: {
      route: "De Versailles Château – Rive Gauche: RER C até Invalides (uns 35 minutos) e troca para a linha 13 até Saint-Denis – Porte de Paris. Uns 1h10 no total.",
      tips: [
        "Na linha 13, pegue sempre a direção Saint-Denis – Université. A outra ponta (Les Courtilles) vai para Asnières e não passa em Saint-Denis.",
        "Versalhes fica fora de Paris, mas desde 2025 o mesmo ticket de 2,55 € vale a viagem inteira.",
        "O RER C passa a cada 15 minutos. Confira o próximo no app antes de sair do palácio.",
      ],
      link: { kind: "maps", label: "Rota de transporte", href: directions("Versailles Château Rive Gauche", PARIS_HOTEL) },
    },
  },
  {
    id: "2026-12-23",
    date: "23/12",
    dayNumber: 23,
    weekday: "Quarta-feira",
    cities: ["paris"],
    title: "Disneyland Paris",
    goal: "O castelo da Bela Adormecida com decoração de Natal, do primeiro ao último show.",
    stops: [
      {
        time: "7h",
        title: "Café e saída cedo",
        text: "Troca para o RER A no centro e segue até Marne-la-Vallée–Chessy. Conte 1h15 a 1h30 de Saint-Denis.",
        links: [
          { kind: "maps", label: "Rota até a Disney", href: directions(PARIS_HOTEL, "Marne-la-Vallée Chessy") },
        ],
      },
      {
        time: "Abertura",
        title: "Main Street e o castelo",
        bullets: [
          "Main Street, U.S.A. e fotos no castelo.",
          "Big Thunder Mountain, Pirates of the Caribbean e Phantom Manor.",
        ],
        note: "Ajuste a ordem pelas filas do app oficial.",
        links: [
          { kind: "tickets", href: "https://www.disneylandparis.com/" },
          { kind: "maps", href: maps("Disneyland Park, Marne-la-Vallée") },
        ],
      },
      {
        time: "12h",
        title: "Almoço rápido no parque",
      },
      {
        time: "13h",
        title: "Atrações, lojas e personagens",
        text: "Pausas para se aquecer e fotos com a decoração de Natal.",
      },
      {
        time: "Noite",
        title: "Parada e show de encerramento",
        text: "Conferir os horários no calendário oficial e voltar direto para a hospedagem.",
      },
    ],
    wayBack: {
      route: "Da Disney: RER A em Marne-la-Vallée – Chessy até Châtelet – Les Halles (uns 40 minutos), linha 14 até Saint-Lazare e linha 13 até Saint-Denis – Porte de Paris. Conte 1h20.",
      tips: [
        "Na linha 13, pegue sempre a direção Saint-Denis – Université. A outra ponta (Les Courtilles) vai para Asnières e não passa em Saint-Denis.",
        "Depois do show de encerramento a estação lota. Esperar 15 minutos no parque ajuda a pegar um trem mais vazio.",
        "Confira no app o horário do último RER A antes do show. Amanhã a saída é às 5h45.",
      ],
      link: { kind: "maps", label: "Rota de transporte", href: directions("Marne-la-Vallée Chessy", PARIS_HOTEL) },
    },
    tip: "Amanhã a saída é às 5h45 para o Eurostar. Malas fechadas e passaportes separados antes de ir para a Disney. Nada de pub hoje.",
  },
  {
    id: "2026-12-24",
    date: "24/12",
    dayNumber: 24,
    weekday: "Quinta-feira",
    cities: ["paris", "london"],
    title: "Eurostar e véspera de Natal em Londres",
    goal: "Mercados e lugares históricos antes de tudo fechar cedo na véspera.",
    stops: [
      {
        time: "5h45",
        title: "Saída de Saint-Denis",
        text: "15 minutos a pé até a Gare de Saint-Denis e RER D até a Gare du Nord (uma parada, uns 6 minutos). Estar no embarque do Eurostar às 6h32: os portões fecham às 7h02. Controle de passaporte britânico ainda em Paris.",
        note: "Na véspera, confira no app os trens das 6h: obras e greves podem mudar o RER D.",
        links: [
          { kind: "maps", label: "Gare du Nord", href: maps("Gare du Nord Eurostar, Paris") },
          { kind: "site", label: "Eurostar", href: "https://www.eurostar.com/" },
        ],
      },
      {
        time: "7h32",
        title: "Eurostar 9009 Paris → Londres",
        text: "Chegada em St Pancras às 9h (horário de Londres, 1h a menos).",
        bullets: [
          "Mylena e Gustavo: vagão 13, assentos 33 e 34.",
          "Paloma: vagão 12, assento 71 (reserva separada).",
        ],
      },
      {
        time: "10h30",
        title: "Borough Market",
        text: "Barracas de comida, queijos e doces. Almoço antecipado por aqui.",
        note: "Na véspera de Natal funciona das 8h às 15h e fecha de 25 a 27/12.",
        links: [
          { kind: "site", href: "https://boroughmarket.org.uk/" },
          { kind: "maps", href: maps("Borough Market, London") },
        ],
      },
      {
        time: "12h15",
        title: "St Dunstan in the East",
        text: "Jardim entre as ruínas de uma igreja gótica. Parada gratuita de 30 minutos.",
        links: [{ kind: "maps", href: maps("St Dunstan in the East Church Garden, London") }],
      },
      {
        time: "13h",
        title: "Leadenhall Market",
        text: "Mercado vitoriano coberto, com teto ornamentado e decoração festiva.",
        links: [
          { kind: "site", href: "https://leadenhallmarket.co.uk/" },
          { kind: "maps", href: maps("Leadenhall Market, London") },
        ],
      },
      {
        time: "14h",
        title: "Tower Bridge",
        text: "Caminhada pela ponte e vista da Tower of London.",
        links: [
          { kind: "site", href: "https://www.towerbridge.org.uk/" },
          { kind: "maps", href: maps("Tower Bridge, London") },
        ],
      },
      {
        time: "16h",
        title: "Southbank Centre Winter Market",
        text: "Feira de Natal à beira do Tâmisa, com bebidas quentes e lembranças.",
        links: [
          { kind: "site", href: "https://www.southbankcentre.co.uk/" },
          { kind: "maps", href: maps("Southbank Centre Winter Market, London") },
        ],
      },
      {
        time: "18h30",
        title: "London Eye iluminada e check-in",
        text: "Vista de fora e retorno para Cricklewood. Check-in no The Windmill Hotel até as 22h.",
        note: "A recepção funciona das 10h às 17h: avise o hotel antes que vocês chegam à noite.",
        links: [
          { kind: "site", href: "https://www.londoneye.com/" },
          { kind: "maps", label: "Rota até a hospedagem", href: directions("London Eye", LONDON_HOTEL) },
        ],
      },
    ],
    wayBack: {
      route: "Da London Eye: atravesse a Westminster Bridge até a estação Westminster, pegue a Jubilee line até Kilburn (uns 15 minutos) e o ônibus 16 ou 32 pela Kilburn High Road até Cricklewood Broadway.",
      tips: [
        "Na véspera de Natal metrô, trem e ônibus encerram mais cedo que o normal. Confira no app TfL Go o último horário antes de sair.",
        "Não precisa de bilhete: passe o mesmo cartão contactless (ou o celular) na entrada. Cada pessoa usa o seu, e o gasto do dia tem teto.",
        "Plano B: Thameslink de St Pancras ou Farringdon até Cricklewood, a 5 minutos a pé do hotel.",
      ],
      link: { kind: "maps", label: "Rota de transporte", href: directions("London Eye", LONDON_HOTEL) },
    },
    tip: "Se o Eurostar atrasar, encurte Tower Bridge. Borough Market e Southbank são prioridade.",
  },
  {
    id: "2026-12-25",
    date: "25/12",
    dayNumber: 25,
    weekday: "Sexta-feira",
    cities: ["london"],
    title: "Natal em Westminster",
    goal: "Clima natalino ao ar livre, sem depender de atrações abertas ou de metrô.",
    stops: [
      {
        time: "10h",
        title: "Buckingham Palace",
        text: "Fachada e portões. Sem troca da guarda no dia de Natal.",
        links: [
          { kind: "site", href: "https://www.rct.uk/visit/buckingham-palace" },
          { kind: "maps", href: maps("Buckingham Palace, London") },
        ],
      },
      {
        time: "11h",
        title: "St James's Park",
        text: "O lago, as pontes e os prédios históricos ao fundo.",
        links: [
          { kind: "site", href: "https://www.royalparks.org.uk/" },
          { kind: "maps", href: maps("St James's Park, London") },
        ],
      },
      {
        time: "12h",
        title: "Big Ben e Westminster",
        text: "Parlamento, Westminster Bridge e a vista do Tâmisa.",
        links: [{ kind: "maps", href: maps("Big Ben, London") }],
      },
      {
        time: "13h",
        title: "Almoço de Natal reservado",
        text: "Um Christmas roast tradicional: carne assada, batatas, legumes e molho.",
        note: "Reservar com antecedência. Não deixe para o dia.",
      },
      {
        time: "15h",
        title: "Trafalgar Square",
        text: "A árvore de Natal norueguesa, se ainda houver disposição.",
        optional: true,
        links: [{ kind: "maps", href: maps("Trafalgar Square, London") }],
      },
    ],
    wayBack: {
      route: "No dia de Natal não há metrô, trem nem ônibus em Londres. De Westminster até Cricklewood são uns 9 km: só a pé (cerca de 2h), de bicicleta ou de carro.",
      tips: [
        "As bicicletas Santander Cycles costumam funcionar no dia 25. Dá para pedalar até a região de Marble Arch / Edgware Road, mas o resto do caminho não tem estações.",
        "Se for voltar a pé, saia ainda com luz: o sol se põe por volta das 16h.",
      ],
      link: { kind: "maps", label: "Rota de transporte", href: directions("Westminster, London", LONDON_HOTEL) },
    },
    tip: "Hoje não há metrô, trem nem ônibus. De Cricklewood a Westminster são uns 9 km: vá a pé ou de Santander Cycles, com calçado confortável.",
  },
  {
    id: "2026-12-26",
    date: "26/12",
    dayNumber: 26,
    weekday: "Sábado",
    cities: ["london", "lisbon"],
    title: "Covent Garden e voo para Lisboa",
    goal: "Check-out cedo, malas guardadas perto do trem do aeroporto e o centro de Londres até o fim da tarde.",
    stops: [
      {
        time: "9h30",
        title: "Check-out e malas",
        text: "Saída do The Windmill até as 11h. Malas no guarda-volumes perto da Liverpool Street, de onde sai o Stansted Express.",
        links: [
          { kind: "maps", label: "Rota até Liverpool Street", href: directions(LONDON_HOTEL, "London Liverpool Street Station") },
        ],
      },
      {
        time: "11h30",
        title: "Covent Garden",
        text: "Mercado coberto, árvore de Natal e uma pausa para café ou sobremesa.",
        links: [
          { kind: "site", href: "https://www.coventgarden.london/" },
          { kind: "maps", href: maps("Covent Garden Market, London") },
        ],
      },
      { time: "12h30", title: "Almoço em Covent Garden" },
      {
        time: "13h30",
        title: "Leicester Square Christmas Market",
        text: "Feira menor, ótima para lembranças.",
        links: [{ kind: "maps", href: maps("Leicester Square, London") }],
      },
      {
        time: "14h30",
        title: "Trafalgar Square",
        text: "Se não deu no dia 25. Senão, um café pelo centro.",
        links: [{ kind: "maps", href: maps("Trafalgar Square, London") }],
      },
      {
        time: "16h",
        title: "Malas e Stansted Express",
        text: "Retirar as malas e pegar o trem na Liverpool Street. São uns 50 minutos até Stansted.",
        note: "Boxing Day tem horário reduzido. Confira os trens do dia e chegue a Stansted até as 18h.",
        links: [
          { kind: "site", label: "Stansted Express", href: "https://www.stanstedexpress.com/" },
          { kind: "maps", href: maps("London Stansted Airport") },
        ],
      },
      {
        time: "18h",
        title: "Balcão da Ryanair",
        text: "Passaporte brasileiro precisa da conferência de documentos no balcão antes da segurança, mesmo com o check-in online feito.",
      },
      {
        time: "20h55",
        title: "Voo FR 1080 Stansted → Lisboa",
        text: "2h50 de voo, mesmo fuso horário. Pouso às 23h45.",
      },
      {
        time: "23h45",
        title: "Chegada e O Elétrico Guesthouse",
        text: "Metrô até Intendente, a 2 minutos da Rua dos Anjos. A guesthouse manda o código de acesso por e-mail antes da chegada.",
        links: [
          { kind: "maps", label: "Rota até a hospedagem", href: directions("Aeroporto Humberto Delgado, Lisboa", LISBON_HOTEL_1) },
        ],
      },
    ],
    wayBack: {
      route: "Do aeroporto de Lisboa: metrô linha vermelha até Alameda e troca para a linha verde (direção Cais do Sodré) até Intendente. A guesthouse fica a 2 minutos a pé da estação. Uns 25 minutos.",
      tips: [
        "O metrô fecha à 1h. Com pouso às 23h45, é viável se não houver demora nas malas. Saia direto para a estação, no piso de baixo do Terminal 1.",
        "Comprem o cartão Navegante (0,50 €) na máquina do metrô e carreguem uma viagem por pessoa (cerca de 2 €).",
        "Se passar da 0h30, o metrô pode não dar tempo: aí só aplicativo.",
      ],
      link: { kind: "maps", label: "Rota de transporte", href: directions("Aeroporto Humberto Delgado, Lisboa", LISBON_HOTEL_1) },
    },
    tip: "Notting Hill saiu do roteiro para caber o voo. Se o Stansted Express estiver com poucos horários, saia mais cedo da Trafalgar Square.",
  },
  {
    id: "2026-12-27",
    date: "27/12",
    dayNumber: 27,
    weekday: "Domingo",
    cities: ["lisbon"],
    title: "A Baixa iluminada",
    goal: "Primeiro dia em Lisboa com calma, depois da chegada à meia-noite.",
    stops: [
      {
        time: "10h30",
        title: "Manhã sem pressa nos Anjos",
        text: "Café e pastel de nata pelo bairro. Do Intendente até o Rossio são uns 15 minutos a pé, ladeira abaixo.",
        links: [
          { kind: "maps", label: "Rota até o Rossio", href: directions(LISBON_HOTEL_1, "Praça do Rossio, Lisboa") },
          { kind: "site", label: "Metro de Lisboa", href: "https://www.metrolisboa.pt/" },
        ],
      },
      {
        time: "13h",
        title: "Almoço e Rossio",
        text: "Praça do Rossio, Praça da Figueira e um copinho de ginjinha.",
        links: [{ kind: "maps", href: maps("A Ginjinha Sem Rival, Rua das Portas de Santo Antão 7, Lisboa") }],
      },
      {
        time: "14h30",
        title: "Rua Augusta e Praça do Comércio",
        text: "A árvore de Natal gigante da praça e a vista do Tejo. Dá para subir no Arco da Rua Augusta.",
        links: [{ kind: "maps", href: maps("Arco da Rua Augusta, Lisboa") }],
      },
      {
        time: "16h",
        title: "Chiado",
        text: "Livraria Bertrand (a mais antiga do mundo em funcionamento) e café na A Brasileira.",
        links: [
          { kind: "maps", label: "Livraria Bertrand", href: maps("Livraria Bertrand Chiado, Lisboa") },
          { kind: "maps", label: "A Brasileira", href: maps("Café A Brasileira, Chiado, Lisboa") },
        ],
      },
      {
        time: "17h",
        title: "Pôr do sol no Miradouro de São Pedro de Alcântara",
        text: "O castelo e a Baixa ganhando luz. O sol se põe por volta das 17h20.",
        links: [{ kind: "maps", href: maps("Miradouro de São Pedro de Alcântara, Lisboa") }],
      },
      {
        time: "19h",
        title: "Wonderland Lisboa",
        text: "A feira de Natal da cidade, no Parque Eduardo VII. Roda-gigante, pista de gelo e barraquinhas.",
        optional: true,
        note: "Confirmar se ainda funciona em 27/12.",
        links: [{ kind: "maps", href: maps("Wonderland Lisboa, Parque Eduardo VII") }],
      },
    ],
    wayBack: {
      route: "Da Wonderland (Parque Eduardo VII): estação Marquês de Pombal, linha azul até Baixa-Chiado e troca para a linha verde (direção Telheiras) até Intendente. Uns 25 minutos.",
      tips: [
        "Do Rossio ou da Baixa dá para voltar a pé: 15 minutos subindo pela Rua da Palma.",
        "O mesmo cartão Navegante serve para metrô, ônibus e elétricos. Recarregue com o modo Zapping (saldo em euros) para não se preocupar.",
      ],
      link: { kind: "maps", label: "Rota de transporte", href: directions("Parque Eduardo VII, Lisboa", LISBON_HOTEL_1) },
    },
    tip: "Amanhã o passeio sai às 7h e é dia de trocar de hospedagem: deixe as malas fechadas antes de dormir.",
  },
  {
    id: "2026-12-28",
    date: "28/12",
    dayNumber: 28,
    weekday: "Segunda-feira",
    cities: ["lisbon"],
    title: "Fátima, Batalha, Nazaré e Óbidos",
    goal: "Bate e volta de 10 horas com a Vision Tours: o santuário, o mosteiro, as ondas gigantes e a vila medieval. À noite, troca de hospedagem.",
    stops: [
      {
        time: "6h45",
        title: "Check-out da O Elétrico",
        text: "Malas fechadas e guardadas na guesthouse até a volta do passeio. Até a Praça dos Restauradores são uns 15 minutos a pé, ladeira abaixo.",
        note: "A recepção só abre das 9h às 15h: combine antes como deixar e retirar as malas.",
        links: [
          { kind: "maps", label: "Rota até o ponto de encontro", href: directions(LISBON_HOTEL_1, "Praça dos Restauradores 24, 1250-096 Lisboa") },
        ],
      },
      {
        time: "7h30",
        title: "Ponto de encontro na Praça dos Restauradores",
        text: "Praça dos Restauradores, 24 · 1250-096 Lisboa. Apresentar o voucher da reserva ao guia.",
        note: "Chegar às 7h30 em ponto: o grupo sai às 8h e não espera.",
        links: [
          { kind: "maps", href: maps("Praça dos Restauradores 24, 1250-096 Lisboa") },
          { kind: "site", label: "Vision Tours", href: "https://www.visiontoursportugal.com/tour/907817" },
          { kind: "site", label: "WhatsApp da agência", href: "https://wa.me/351930414756" },
        ],
      },
      {
        time: "8h",
        title: "Saída de Lisboa",
        text: "Viagem de van com o guia comentando pelo caminho. São cerca de 1h30 até Fátima.",
      },
      {
        time: "≈ 9h30",
        title: "Santuário de Fátima",
        text: "A Capelinha das Aparições, a Basílica de Nossa Senhora do Rosário, onde estão os três pastorinhos, e a Basílica da Santíssima Trindade.",
        links: [
          { kind: "site", href: "https://www.fatima.pt/" },
          { kind: "maps", href: maps("Santuário de Fátima") },
        ],
      },
      {
        time: "≈ 12h",
        title: "Nazaré e almoço",
        text: "O mirante do Sítio sobre a praia das ondas gigantes e almoço livre com peixe fresco.",
        links: [{ kind: "maps", label: "Miradouro do Sítio", href: maps("Miradouro do Suberco, Nazaré") }],
      },
      {
        time: "≈ 14h30",
        title: "Mosteiro da Batalha",
        text: "Gótico e manuelino, erguido para celebrar a Batalha de Aljubarrota. As Capelas Imperfeitas não têm teto até hoje.",
        note: "O ingresso dos monumentos não está incluído no passeio.",
        links: [
          { kind: "tickets", href: "https://www.museusemonumentos.pt/" },
          { kind: "maps", href: maps("Mosteiro da Batalha") },
        ],
      },
      {
        time: "≈ 16h",
        title: "Óbidos",
        text: "A vila dentro das muralhas, as ruelas de casas brancas e a ginjinha no copinho de chocolate.",
        links: [{ kind: "maps", href: maps("Porta da Vila, Óbidos") }],
      },
      {
        time: "≈ 18h",
        title: "Volta à Praça dos Restauradores",
        text: "Buscar as malas na O Elétrico e seguir de metrô até o apartamento em Benfica.",
        links: [
          { kind: "maps", label: "Rota até Benfica", href: directions(LISBON_HOTEL_1, LISBON_HOTEL_2) },
        ],
      },
      {
        time: "≈ 19h30",
        title: "Check-in na Ola Lisbon Benfica",
        text: "Apartamento ao lado do Estádio da Luz, com cozinha e máquina de lavar. Jantar por perto.",
        note: "Avisar a Ola Lisbon do horário de chegada com antecedência.",
        links: [{ kind: "maps", href: maps(LISBON_HOTEL_2) }],
      },
    ],
    wayBack: {
      route: "Da Praça dos Restauradores: 15 minutos a pé até a O Elétrico para pegar as malas. Depois, estação Intendente, linha verde até Baixa-Chiado e linha azul (direção Reboleira) até Colégio Militar/Luz. Uns 30 minutos de metrô e 8 minutos a pé até o apartamento.",
      tips: [
        "Use os elevadores da Baixa-Chiado: a baldeação tem escadas rolantes longas e é mais fácil com malas.",
        "Fora do horário de pico (depois das 19h) o metrô fica mais vazio para as malas.",
      ],
      link: { kind: "maps", label: "Rota de transporte", href: directions(LISBON_HOTEL_1, LISBON_HOTEL_2) },
    },
    tip: "A ordem das paradas pode mudar conforme o guia. Leve casaco, guarda-chuva e alguns euros para ingressos e almoço.",
  },
  {
    id: "2026-12-29",
    date: "29/12",
    dayNumber: 29,
    weekday: "Terça-feira",
    cities: ["lisbon"],
    title: "Belém e o Tejo",
    goal: "A Lisboa dos descobrimentos e o pastel de nata original, terminando no Cais do Sodré.",
    stops: [
      {
        time: "9h30",
        title: "Mosteiro dos Jerónimos",
        text: "O claustro manuelino e o túmulo de Vasco da Gama na igreja de Santa Maria.",
        note: "A entrada da igreja é gratuita; o claustro precisa de ingresso.",
        links: [
          { kind: "tickets", href: "https://www.museusemonumentos.pt/" },
          { kind: "maps", href: maps("Mosteiro dos Jerónimos, Lisboa") },
        ],
      },
      {
        time: "11h",
        title: "Pastéis de Belém",
        text: "Comer ali mesmo, quentinho, com canela e açúcar.",
        links: [
          { kind: "site", href: "https://pasteisdebelem.pt/" },
          { kind: "maps", href: maps("Pastéis de Belém, Rua de Belém 84, Lisboa") },
        ],
      },
      {
        time: "11h45",
        title: "Padrão dos Descobrimentos e Torre de Belém",
        text: "Caminhada pela beira do rio. O mirante do Padrão tem vista para a rosa dos ventos no chão.",
        links: [
          { kind: "site", label: "Padrão", href: "https://padraodosdescobrimentos.pt/" },
          { kind: "maps", label: "Torre de Belém", href: maps("Torre de Belém, Lisboa") },
        ],
      },
      {
        time: "13h",
        title: "MAAT e almoço",
        text: "A cobertura ondulada do museu é um mirante gratuito sobre o Tejo.",
        links: [
          { kind: "site", href: "https://www.maat.pt/" },
          { kind: "maps", href: maps("MAAT, Lisboa") },
        ],
      },
      {
        time: "15h",
        title: "LX Factory",
        text: "Antiga fábrica com lojas, livraria Ler Devagar e cafés, sob a Ponte 25 de Abril.",
        links: [
          { kind: "site", href: "https://lxfactory.com/" },
          { kind: "maps", href: maps("LX Factory, Lisboa") },
        ],
      },
      {
        time: "18h",
        title: "Time Out Market e Pink Street",
        text: "Jantar no mercado do Cais do Sodré e uma volta pela Rua Nova do Carvalho.",
        links: [
          { kind: "site", href: "https://www.timeoutmarket.com/lisboa/" },
          { kind: "maps", href: maps("Time Out Market Lisboa") },
        ],
      },
    ],
    wayBack: {
      route: "Do Time Out Market: estação Cais do Sodré, linha verde até Baixa-Chiado e troca para a linha azul (direção Reboleira) até Colégio Militar/Luz. Uns 30 minutos, mais 8 a pé.",
      tips: [
        "De manhã, para Belém: linha azul até Baixa-Chiado e, da Praça da Figueira, o elétrico 15E.",
        "Da LX Factory até o Cais do Sodré, o elétrico 15E ou o trem de Alcântara-Mar fazem o caminho em 10 minutos.",
      ],
      link: { kind: "maps", label: "Rota de transporte", href: directions("Time Out Market Lisboa", LISBON_HOTEL_2) },
    },
    tip: "Metrô (linha azul) de Colégio Militar/Luz até a Baixa-Chiado e elétrico 15E da Praça da Figueira até Belém. Vá cedo: depois das 11h os Jerónimos lotam.",
  },
  {
    id: "2026-12-30",
    date: "30/12",
    dayNumber: 30,
    weekday: "Quarta-feira",
    cities: ["lisbon"],
    title: "Alfama, castelo e réveillon antecipado",
    goal: "A Lisboa antiga de manhã e o último jantar da viagem ao som do fado.",
    stops: [
      {
        time: "8h30",
        title: "Elétrico 28",
        text: "Linha azul até Restauradores e 10 minutos a pé até o Martim Moniz. Embarque cedo, antes da fila, e desça perto do castelo.",
        links: [
          { kind: "site", label: "Carris", href: "https://www.carris.pt/" },
          { kind: "maps", href: maps("Martim Moniz elétrico 28, Lisboa") },
        ],
      },
      {
        time: "9h30",
        title: "Castelo de São Jorge",
        text: "Muralhas, pavões e a melhor vista panorâmica da cidade.",
        links: [
          { kind: "tickets", href: "https://castelodesaojorge.pt/" },
          { kind: "maps", href: maps("Castelo de São Jorge, Lisboa") },
        ],
      },
      {
        time: "11h30",
        title: "Miradouros de Alfama",
        text: "Portas do Sol e Santa Luzia, com os azulejos e o rio lá embaixo.",
        links: [
          { kind: "maps", label: "Portas do Sol", href: maps("Miradouro das Portas do Sol, Lisboa") },
          { kind: "maps", label: "Santa Luzia", href: maps("Miradouro de Santa Luzia, Lisboa") },
        ],
      },
      {
        time: "12h30",
        title: "Sé de Lisboa e almoço em Alfama",
        text: "A catedral mais antiga da cidade e uma tasca pelas vielas.",
        links: [{ kind: "maps", href: maps("Sé de Lisboa") }],
      },
      {
        time: "15h",
        title: "Museu Nacional do Azulejo",
        text: "Cinco séculos de azulejos e um painel de Lisboa antes do terremoto de 1755.",
        links: [
          { kind: "tickets", href: "https://www.museusemonumentos.pt/" },
          { kind: "maps", href: maps("Museu Nacional do Azulejo, Lisboa") },
        ],
      },
      {
        time: "17h30",
        title: "Descanso e malas",
        text: "Volta à hospedagem para fechar as malas antes do jantar.",
      },
      {
        time: "20h",
        title: "Jantar com fado em Alfama",
        text: "O brinde de fim de ano da viagem, com bacalhau e vinho verde.",
        note: "Reservar. Voltar até 22h30: o transfer para o aeroporto passa a partir de 1h05.",
        links: [
          { kind: "site", label: "Clube de Fado", href: "https://www.clube-de-fado.com/" },
          { kind: "maps", href: maps("Clube de Fado, Alfama, Lisboa") },
        ],
      },
    ],
    wayBack: {
      route: "Do jantar com fado: 10 minutos a pé descendo até a estação Terreiro do Paço e linha azul direto até Colégio Militar/Luz, sem baldeação. Uns 25 minutos, mais 8 a pé.",
      tips: [
        "Saindo às 22h30 sobra tempo: o metrô funciona até a 1h.",
        "Alfama à noite tem ladeiras escuras e pedra escorregadia. Desça pela Rua de São João da Praça, que é mais larga.",
      ],
      link: { kind: "maps", label: "Rota de transporte", href: directions("Alfama, Lisboa", LISBON_HOTEL_2) },
    },
    tip: "Alternativa à tarde: Oceanário de Lisboa, no Parque das Nações.",
  },
  {
    id: "2026-12-31",
    date: "31/12",
    dayNumber: 31,
    weekday: "Quinta-feira",
    cities: ["lisbon", "brazil"],
    title: "Volta para casa, a tempo da virada",
    goal: "Madrugada em Lisboa, conexão em Paris e o réveillon no Brasil.",
    stops: [
      {
        time: "1h05",
        title: "Transfer privativo até o aeroporto",
        text: "Carro da Tour de Lisboa, porta a porta, para os três e até 3 malas. O motorista chega entre 1h05 e 1h35 e espera no máximo 15 minutos.",
        bullets: [
          "Estar na porta do prédio às 1h: o apartamento não tem recepção.",
          "A empresa pode ligar ou mandar e-mail antes para combinar o encontro.",
        ],
        note: "Cancelamento grátis só até 29/12. Emergência: +351 910 910 122.",
        links: [
          { kind: "site", label: "Ligar para o transfer", href: "tel:+351910910122" },
          { kind: "maps", label: "Rota até o aeroporto", href: directions(LISBON_HOTEL_2, "Aeroporto Humberto Delgado, Lisboa", "driving") },
        ],
      },
      {
        time: "5h30",
        title: "Voo Lisboa → Paris",
        text: "Pouso em Paris com 1h a mais no relógio.",
      },
      {
        time: "Conexão",
        title: "Paris → Brasil",
        text: "A saída do Espaço Schengen (carimbo de saída) acontece aqui. Siga as placas de conexões internacionais.",
        note: "Conferir terminal e horário do voo para o Brasil no cartão de embarque.",
      },
    ],
    tip: "Feliz Ano Novo! 🥂",
  },
];

export const generalChecklist: ChecklistGroup[] = [
  {
    title: "Documentos",
    items: [
      "Passaportes válidos por mais de 6 meses",
      "Seguro-viagem (obrigatório no Espaço Schengen)",
      "Verificar se o ETIAS europeu já é exigido",
    ],
  },
  {
    title: "Mala",
    items: [
      "Casacos, luvas, cachecol e calçado que aguente chuva",
      "Adaptadores de tomada: europeu (Paris, Lisboa) e britânico (Londres)",
      "Bateria portátil e chip ou eSIM com dados na Europa",
    ],
  },
];

export const usefulLinks: TripLink[] = [
  { kind: "site", label: "ETA do Reino Unido", href: "https://www.gov.uk/eta" },
  { kind: "site", label: "ETIAS (Europa)", href: "https://travel-europe.europa.eu/etias_en" },
  { kind: "site", label: "Eurostar", href: "https://www.eurostar.com/" },
  { kind: "site", label: "RATP (Paris)", href: "https://www.ratp.fr/" },
  { kind: "site", label: "TfL (Londres)", href: "https://tfl.gov.uk/" },
  { kind: "site", label: "Metro de Lisboa", href: "https://www.metrolisboa.pt/" },
];

export type ChecklistSection = {
  id: string;
  label: string;
  city: CityId;
  groups: ChecklistGroup[];
};

export const checklistSections: ChecklistSection[] = [
  { id: "geral", label: "Geral", city: "brazil", groups: generalChecklist },
  ...cities.map((c) => ({ id: c.id, label: c.name, city: c.id, groups: c.checklist })),
];

export const cityById = Object.fromEntries(cities.map((c) => [c.id, c])) as Record<City["id"], City>;
export const dayById = Object.fromEntries(days.map((d) => [d.id, d])) as Record<string, Day>;
