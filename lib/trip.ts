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
  wayThere?: WayBack;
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

export type TransitHours = {
  mode: string;
  hours: string;
  note?: string;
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
  transit: TransitHours[];
  transitTips: string[];
};

export type Leg = {
  id: string;
  date: string;
  mode: "flight" | "train";
  from: { code: string; place: string; time: string };
  to: { code: string; place: string; time: string };
  carrier: string;
  operator: "airfrance" | "eurostar" | "ryanair";
  number?: string;
  details: string[];
  cities: [CityId, CityId];
};

export const maps = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

const directions = (origin: string, destination: string, mode: "transit" | "driving" | "walking" = "transit") =>
  `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}&travelmode=${mode}`;

export const trip = {
  title: "Roteiro Europa 2026",
  year: 2026,
  period: "18 a 31 de dezembro de 2026",
  departureISO: "2026-12-18T20:40:00-03:00",
  route: ["GRU", "CDG", "STP", "LIS", "CDG", "GRU"],
};

const PARIS_HOTEL = "11 Rue Lorget, 93200 Saint-Denis, França";
const LONDON_HOTEL = "57 Cricklewood Broadway, London NW2 3JX, Reino Unido";
const LISBON_HOTEL_1 = "Rua dos Anjos 12, 1150-037 Lisboa, Portugal";
const LISBON_HOTEL_2 = "Rua de Ponta Delgada 58, 1000-243 Lisboa, Portugal";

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
          "Versalhes pago: 3 ingressos Passeport para 22/12 às 9h (entrada A). Deixar os 3 QR codes salvos no celular",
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
          "Conferir na véspera o RER D das 5h29 e 5h50 de 24/12 (Saint-Denis → Gare du Nord) e se há obras ou greve",
          "Deixar malas e documentos prontos antes de sair para a Disney (23/12)",
          "Combinar com o anfitrião como deixar as chaves na saída às 5h05 de 24/12",
          "Carregar no celular (ou no Navigo Easy) 3 tickets de metrô/RER para a manhã de 24/12",
        ],
      },
    ],
    closingNotes: [
      "Disney e Versalhes ocupam o dia inteiro: nada de pub nessas noites.",
      "O dia 20 é o mais corrido. Se a Primark esticar, pule o terraço do Arco e vá direto para a Champs-Élysées.",
      "A Disney ficou na véspera do Eurostar: volte direto do parque, porque a saída do dia 24 é às 5h05.",
      "Horários de inverno, feiras e decorações de 2026 devem ser confirmados nos sites oficiais.",
    ],
    transit: [
      { mode: "Metrô", hours: "5h30 à 1h15", note: "Sextas, sábados e vésperas de feriado: até 2h15. É o horário do último trem no fim da linha; nas estações do meio ele passa antes." },
      { mode: "RER (A, B, C, D)", hours: "≈ 5h à 0h30–1h", note: "Varia por ramal. Confira o último trem no app." },
      { mode: "Ônibus da cidade", hours: "≈ 6h30 às 20h30–0h30", note: "Cada linha tem um horário. À noite, prefira o metrô." },
      { mode: "Noctilien (ônibus noturno)", hours: "≈ 0h30 às 5h30", note: "Linhas N, com o mesmo ticket. Cobrem os buracos da madrugada." },
      { mode: "Ônibus 9517 (aeroporto)", hours: "≈ 5h20 à 0h30" },
    ],
    transitTips: [
      "Sábado 19/12: metrô até 2h15. Domingo 20 a quarta 23: até 1h15.",
      "Para voltar a Saint-Denis sem susto, saia do centro até meia-noite: a linha 13 tem baldeação e o último trem passa antes da 1h15 nas estações do centro.",
      "Disney (23/12): saia do parque até umas 23h. O RER A até Châtelet leva 40 minutos, e ainda faltam a linha 14 e a 13.",
      "Dia 24: o RER D de Saint-Denis já tem trem às 5h29 (e às 5h50). O metrô só começa por volta das 5h30, por isso o plano principal é o RER.",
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
        checkIn: "Qui, 24/12 · chegada às 10h (padrão: 15h)",
        checkOut: "Sáb, 26/12 · até 11h",
      },
    ],
    intro:
      "Três dias de Londres no auge das festas. Véspera de Natal entre mercados, London Eye e luzes; Natal com missa, parques e Westminster com a cidade vazia; e Boxing Day em Notting Hill, Winter Wonderland e liquidações antes do voo noturno para Lisboa.",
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
        name: "Hyde Park Winter Wonderland",
        when: "Sáb, 26/12",
        detail: "Parque de diversões, patinação e feira. Fecha no Natal e reabre às 10h no dia 26.",
        href: "https://hydeparkwinterwonderland.com/",
      },
    ],
    checklist: [
      {
        title: "Entrada no Reino Unido",
        items: [
          "Solicitar a ETA (autorização eletrônica) do Reino Unido para os três",
          "Eurostar 9009 às 7h32: chegar na Gare du Nord por volta das 5h45, quase 2h antes (portões fecham às 7h02)",
        ],
      },
      {
        title: "Reservas e ingressos",
        items: [
          "Pedir ao Windmill check-in antecipado às 10h de 24/12 (£21) ou, no mínimo, guardar as malas",
          "Comprar a London Eye para 24/12 às 15h30 (pôr do sol)",
          "Reservar o almoço de Natal (25/12) perto de Westminster",
          "Confirmar o horário da missa de Natal na Westminster Cathedral (25/12)",
          "Comprar a entrada da Winter Wonderland para 26/12 às 10h",
          "Reservar guarda-volumes perto de Marble Arch para 26/12 (Stasher ou Bounce)",
        ],
      },
      {
        title: "Comida e transporte",
        items: [
          "Comprar café da manhã e lanches do dia 25 ainda no dia 24",
          "Thameslink St Pancras → Cricklewood ao chegar (24/12, uns 20 minutos)",
          "Instalar Uber, Bolt e FreeNow para o dia 25 (sem transporte público)",
          "Comprar o Stansted Express de 26/12 (Tottenham Hale → Stansted Airport): confirmado, a cada 30 minutos",
          "Fazer o check-in online da Ryanair (FR 1080) e conferir a franquia de bagagem",
        ],
      },
    ],
    closingNotes: [
      "Na véspera de Natal o transporte fecha mais cedo. No dia 25 não há metrô, trem nem ônibus: a ida e a volta do centro são de Uber, Bolt ou FreeNow.",
      "No dia 26 o Stansted Express só sai de Tottenham Hale, e a Elizabeth line não funciona.",
      "British Museum e Natural History Museum fecham de 24 a 26/12.",
      "Londres está 1h atrás de Paris. Ajuste o relógio ao desembarcar do Eurostar.",
      "Na Ryanair, passaporte brasileiro precisa passar no balcão de check-in para conferir os documentos antes da segurança, mesmo com o cartão de embarque no celular.",
    ],
    transit: [
      { mode: "Qui, 24/12 (véspera)", hours: "Encerra mais cedo", note: "Metrô, ônibus e trens fecham antes do normal. A TfL ainda não publicou o horário do último trem: confira no TfL Go no dia." },
      { mode: "Sex, 25/12 (Natal)", hours: "Nada funciona", note: "Sem metrô, ônibus, trem nem barco. Só táxi, Uber/Bolt, Santander Cycles e patinetes." },
      { mode: "Sáb, 26/12 (Boxing Day)", hours: "Metrô e ônibus em horário de domingo", note: "Começa mais tarde de manhã. Sem Elizabeth line. Stansted Express confirmado, mas só de Tottenham Hale, a cada 30 minutos." },
      { mode: "Em dias normais", hours: "Metrô ≈ 5h30 à 0h30", note: "Ônibus noturnos (linhas N) rodam a madrugada toda. Night Tube só sexta e sábado, e não vale para estas datas." },
    ],
    transitTips: [
      "Na véspera de Natal, planeje estar a caminho do hotel até umas 21h.",
      "O Thameslink (St Pancras ↔ Cricklewood) também encerra cedo no dia 24. À noite, a volta é Jubilee line + ônibus 16 ou 32.",
      "No Boxing Day o metrô abre mais tarde que o normal. O ônibus 16, que vai até Marble Arch, é a opção mais segura para a manhã.",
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
        name: "Guesthouse XANA · Apartamento de 1 quarto",
        address: "Rua de Ponta Delgada 58, r/c Dto, Arroios, 1000-243 Lisboa, Portugal",
        checkIn: "Seg, 28/12 · das 14h às 21h",
        checkOut: "Qui, 31/12 · de madrugada, no transfer",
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
          "Conferir o horário da missa de domingo 27/12 na Igreja de São Domingos (12h)",
        ],
      },
      {
        title: "Transporte",
        items: [
          "Carregar o cartão Navegante (metrô e elétrico)",
          "Comprar o cartão Navegante no aeroporto na chegada (26/12): o metrô fecha à 1h",
          "Testar o trajeto até a Praça dos Restauradores na véspera do passeio",
          "Transfer ao aeroporto reservado (Tour de Lisboa): busca em 31/12 entre 1h e 1h30, saindo da XANA",
        ],
      },
      {
        title: "Hospedagens",
        items: [
          "O Elétrico: fazer o registro online e avisar a chegada perto da meia-noite (até 72h antes)",
          "O Elétrico: combinar a guarda das malas em 28/12 e como retirá-las depois das 18h",
          "Guesthouse XANA: avisar a chegada por volta das 19h de 28/12 (check-in só até as 21h) e combinar a entrega das chaves na saída de madrugada",
          "Taxa municipal (€4 por pessoa por noite): na XANA já está no preço do Booking. Conferir se a da O Elétrico é paga lá",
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
      "São duas hospedagens, as duas em Arroios e na linha verde do metrô: a O Elétrico, ao lado da estação Intendente, até 28/12, e a Guesthouse XANA, a 5 minutos da estação Arroios, até o fim.",
    ],
    transit: [
      { mode: "Metrô", hours: "6h30 à 1h, todos os dias", note: "Inclusive fins de semana e feriados. Quem entra na estação até 1h tem garantia de chegar a qualquer estação da linha." },
      { mode: "Trem de Cascais (Belém)", hours: "≈ 5h30 à 1h30", note: "Sai do Cais do Sodré." },
      { mode: "Elétricos (28, 15E)", hours: "Começo da manhã até a noite", note: "Param bem antes do metrô. À noite, prefira o metrô." },
      { mode: "Ônibus da madrugada (Carris)", hours: "Meia-noite às 6h", note: "Rede da Madrugada: poucas linhas e intervalos longos. Confira no app Carris." },
    ],
    transitTips: [
      "Para voltar à XANA (28 a 30/12), entre no metrô até 1h. A estação Arroios fica na linha verde, sem baldeação desde Cais do Sodré, Baixa-Chiado, Rossio e Martim Moniz.",
      "Chegada em 26/12: o pouso é às 23h45 e o metrô fecha à 1h. Se a imigração demorar, a volta é de aplicativo.",
      "Alguns acessos secundários de estação fecham às 21h30. Se a porta estiver fechada, procure a outra saída.",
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
    carrier: "Air France",
    operator: "airfrance",
    details: ["Voo noturno, chegada no sábado 19/12", "Paris está 4h à frente de Brasília"],
    cities: ["brazil", "paris"],
  },
  {
    id: "par-lon",
    date: "Qui, 24/12",
    mode: "train",
    from: { code: "PNO", place: "Paris · Gare du Nord", time: "07:32" },
    to: { code: "STP", place: "Londres · St Pancras", time: "09:00" },
    carrier: "Eurostar",
    operator: "eurostar",
    number: "9009",
    details: ["Chegar na Gare du Nord por volta das 5h45. Portões fecham às 7h02", "Imigração britânica é feita ainda em Paris"],
    cities: ["paris", "london"],
  },
  {
    id: "lon-lis",
    date: "Sáb, 26/12",
    mode: "flight",
    from: { code: "STN", place: "Londres · Stansted", time: "20:55" },
    to: { code: "LIS", place: "Lisboa · Humberto Delgado", time: "23:45" },
    carrier: "Ryanair",
    operator: "ryanair",
    number: "FR 1080",
    details: ["2h50 de voo, mesmo fuso", "Documentos conferidos no balcão antes da segurança"],
    cities: ["london", "lisbon"],
  },
  {
    id: "lis-gru",
    date: "Qui, 31/12",
    mode: "flight",
    from: { code: "LIS", place: "Lisboa", time: "05:30" },
    to: { code: "GRU", place: "Volta ao Brasil", time: "via CDG" },
    carrier: "Air France",
    operator: "airfrance",
    details: ["Conexão em Paris (CDG)", "Transfer busca entre 1h e 1h30", "Saída do Espaço Schengen é na conexão em Paris"],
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
    wayThere: {
      route: "Do aeroporto: CDGVAL (grátis) até Terminal 3 – Roissypôle, ônibus 9517 até Saint-Denis Pleyel e metrô 13 uma estação até Saint-Denis – Porte de Paris. Os detalhes estão nas paradas abaixo.",
      tips: [
        "Total de uns 4,60 € por pessoa: 1 ticket Bus-Tram e 1 ticket Metrô-Trem-RER, comprados no app Île-de-France Mobilités.",
      ],
    },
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
    wayThere: {
      route: "Saída às 8h50. 4 minutos a pé até Saint-Denis – Porte de Paris, linha 13 até Place de Clichy e linha 2 (direção Nation) até Anvers, 3 estações depois. Uns 35 minutos.",
      tips: [
        "Na linha 13, sentido centro, a direção é Châtillon – Montrouge.",
        "De Anvers, 5 minutos a pé pela Rue de Steinkerque até o pé da colina. Suba pelo funicular, que aceita o mesmo ticket do metrô, ou pelas escadarias.",
        "Alternativa sem troca: ficar na linha 13 até Guy Môquet e subir uns 20 minutos a pé pela Rue Caulaincourt até a Place du Tertre.",
        "Um ticket Metrô-Trem-RER (2,55 €) cobre o trajeto inteiro, com a troca.",
      ],
      link: { kind: "maps", label: "Rota até Montmartre", href: directions(PARIS_HOTEL, "Place du Tertre, Paris") },
    },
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
    wayThere: {
      route: "Saída às 8h50. Linha 13 até Champs-Élysées – Clemenceau e troca para a linha 1 (direção Château de Vincennes) até Palais Royal – Musée du Louvre, 3 estações depois. Uns 35 minutos. A saída da estação já dá no Palais-Royal.",
      tips: [
        "Na linha 13, sentido centro, a direção é Châtillon – Montrouge.",
        "Na linha 1 não precisa se preocupar com ramal: todos os trens passam no Louvre.",
      ],
      link: { kind: "maps", label: "Rota até o Palais-Royal", href: directions(PARIS_HOTEL, "Jardin du Palais-Royal, Paris") },
    },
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
    wayThere: {
      route: "Saída às 7h15. Linha 13 até Invalides (uns 25 minutos) e troca para o RER C até Versailles Château – Rive Gauche, a última estação (uns 40 minutos). De lá, 10 minutos a pé até o palácio. Conte 1h15 e chegue por volta das 8h30.",
      tips: [
        "Na linha 13, sentido centro, a direção é Châtillon – Montrouge.",
        "No RER C, confira no painel se o trem vai para Versailles Château – Rive Gauche. Alguns trens da mesma plataforma seguem para Saint-Quentin-en-Yvelines.",
        "Desde 2025 o mesmo ticket de 2,55 € vale até Versalhes.",
      ],
      link: { kind: "maps", label: "Rota até Versalhes", href: directions(PARIS_HOTEL, "Château de Versailles") },
    },
    stops: [
      {
        time: "7h15",
        title: "Trem até Versailles Château–Rive Gauche",
        text: "Linha 13 e RER C. O trajeto completo está em \"Saindo da hospedagem\". A ideia é chegar na porta do palácio às 8h30, com folga para a fila da segurança.",
      },
      {
        time: "9h",
        title: "Palácio principal",
        text: "Ingressos já pagos: 3 Passeports (palácio, jardins e domínio do Trianon) para as 9h. Entrada pela porta A do Pavillon Dufour, no pátio de honra (siga as placas \"Entrance A\").",
        bullets: [
          "O horário vale por meia hora: entrar entre 9h e 9h30.",
          "A entrada é pelo QR code de cada ingresso (estão no PDF do e-mail), um por pessoa. Ele é pedido em todos os controles: guarde até o fim da visita, porque vale também para o Trianon.",
          "Não troca nem devolve. Atraso de mais de 1h pode ter a entrada recusada.",
          "Dentro: apartamentos reais, Galeria dos Espelhos e salões cerimoniais.",
        ],
        links: [
          { kind: "site", label: "Site do palácio", href: "https://en.chateauversailles.fr/" },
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
    wayThere: {
      route: "Saída às 7h. Linha 13 até Saint-Lazare, linha 14 até Châtelet (3 estações) e RER A até Marne-la-Vallée – Chessy, a última estação do ramal (uns 40 minutos). A estação fica na porta do parque. Conte 1h20.",
      tips: [
        "Na linha 13, sentido centro, a direção é Châtillon – Montrouge.",
        "No RER A, pegue o trem para Marne-la-Vallée – Chessy. O ramal de Boissy-Saint-Léger vai para outro lado.",
        "O ticket de 2,55 € vale até a Disney. Compre a volta também, para não pegar fila na saída do show.",
      ],
      link: { kind: "maps", label: "Rota até a Disney", href: directions(PARIS_HOTEL, "Marne-la-Vallée Chessy") },
    },
    stops: [
      {
        time: "7h",
        title: "Café e saída cedo",
        text: "Linha 13, linha 14 e RER A até a porta do parque. O trajeto completo está em \"Saindo da hospedagem\".",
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
        "Confira no app o horário do último RER A antes do show. Amanhã a saída é às 5h05.",
      ],
      link: { kind: "maps", label: "Rota de transporte", href: directions("Marne-la-Vallée Chessy", PARIS_HOTEL) },
    },
    tip: "Amanhã o despertador toca às 4h20 e a saída é às 5h05 para o Eurostar. Malas fechadas, passaportes separados e tickets carregados no celular antes de ir para a Disney. Nada de pub hoje.",
  },
  {
    id: "2026-12-24",
    date: "24/12",
    dayNumber: 24,
    weekday: "Quinta-feira",
    cities: ["paris", "london"],
    title: "Eurostar e véspera de Natal em Londres",
    goal: "Mercados e lugares históricos antes de tudo fechar cedo na véspera.",
    wayThere: {
      route: "Saída às 5h05. Cerca de 1 km a pé (12 a 15 minutos com mala) até a Gare de Saint-Denis, RER D das 5h29 até a Gare du Nord (2 paradas, uns 7 minutos) e chegada no Eurostar por volta das 5h45: quase 2 horas antes do trem.",
      tips: [
        "A estação certa é a Gare de Saint-Denis (RER D), não a de metrô Porte de Paris, que fica do lado da hospedagem mas só abre às 5h30.",
        "Na plataforma, qualquer RER D sentido Paris serve: todos param em Stade de France e depois na Gare du Nord.",
        "Se perder o das 5h29, o próximo é às 5h50 e chega lá por volta das 6h05, ainda 1h30 antes.",
        "Ticket: o mesmo ticket metrô/RER (um por pessoa). Carregue no app na véspera para não pegar fila em máquina às 5h.",
      ],
      link: { kind: "maps", label: "A pé até a Gare de Saint-Denis", href: directions(PARIS_HOTEL, "Gare de Saint-Denis, 93200 Saint-Denis", "walking") },
    },
    stops: [
      {
        time: "4h20",
        title: "Acordar",
        text: "Café rápido, última conferência no quarto e chaves deixadas como combinado com o anfitrião.",
        bullets: [
          "Passaportes, ETA aprovada e QR codes do Eurostar à mão (fora da mala).",
          "No app Île-de-France Mobilités, confira se o RER D das 5h29 está confirmado. Obras noturnas às vezes trocam o trem por ônibus.",
        ],
      },
      {
        time: "5h05",
        title: "Saída a pé até a Gare de Saint-Denis",
        text: "Cerca de 1 km, 12 a 15 minutos arrastando mala. Ainda é noite: andem juntos e pela rua principal, com celular e passaportes guardados.",
        links: [
          { kind: "maps", label: "Rota a pé", href: directions(PARIS_HOTEL, "Gare de Saint-Denis, 93200 Saint-Denis", "walking") },
        ],
      },
      {
        time: "5h29",
        title: "RER D até a Gare du Nord",
        text: "Plataforma sentido Paris (Gare de Lyon / Melun / Malesherbes, qualquer um). Duas paradas: Stade de France – Saint-Denis e Gare du Nord. Chegada por volta das 5h36.",
        note: "Trem seguinte: 5h50, chegando por volta das 5h57. Os horários são do quadro normal de dia útil: confirme no app na véspera.",
      },
      {
        time: "5h45",
        title: "Terminal do Eurostar",
        text: "O RER chega no subsolo. Suba até o saguão principal e siga as placas Londres / Eurostar até as escadas rolantes do 1º andar (Hall 1). O saguão da estação abre às 4h30, então dá para esperar ali se o controle ainda não tiver aberto.",
        bullets: [
          "Ordem lá em cima: QR code na catraca, raio-x das malas, polícia francesa e depois a imigração britânica.",
          "Os portões fecham às 7h02. Depois disso não embarca.",
          "Plano B se o RER D falhar: metrô 13 na Porte de Paris (3 minutos a pé, primeiro trem por volta das 5h35) até Place de Clichy, linha 2 até La Chapelle e 5 minutos a pé até a Gare du Nord. Conte uns 45 minutos.",
          "Plano C: ônibus noturno N44 no ponto Porte de Paris, sentido Gare de l'Est, desce em La Fayette – Magenta – Gare du Nord. Roda até umas 5h30.",
          "Último recurso, só se tudo falhar: carro de aplicativo, uns 20 minutos.",
        ],
        links: [
          { kind: "maps", label: "Gare du Nord · Eurostar", href: maps("Gare du Nord Eurostar, Paris") },
          { kind: "site", label: "Eurostar", href: "https://www.eurostar.com/" },
        ],
      },
      {
        time: "7h32",
        title: "Eurostar 9009 Paris → Londres",
        text: "Chegada em St Pancras às 9h (horário de Londres, 1h a menos).",
        bullets: [
          "Reserva de 2 pessoas: vagão 13, assentos 33 e 34.",
          "Reserva separada: vagão 12, assento 71.",
        ],
      },
      {
        time: "9h20",
        title: "Thameslink até Cricklewood",
        text: "Direto de St Pancras International até Cricklewood, sem baldeação: uns 20 minutos. A plataforma do Thameslink fica no subsolo da própria estação. Da estação Cricklewood até o hotel são 5 minutos a pé.",
        bullets: [
          "Paga com o cartão contactless ou o celular na catraca, um por pessoa.",
          "Os trens passam a cada 15 minutos, mais ou menos. Confira o próximo no app TfL Go.",
        ],
        links: [
          { kind: "maps", label: "St Pancras → hotel", href: directions("London St Pancras International", LONDON_HOTEL) },
        ],
      },
      {
        time: "10h",
        title: "Check-in no The Windmill Hotel",
        text: "Chegar quando a recepção abre, às 10h, deixar as malas e sair só com o necessário.",
        note: "O check-in normal é às 15h. O hotel oferece check-in antecipado por £21: peça com antecedência para já pegar o quarto e a chave. Senão, deixe as malas guardadas e pegue a chave antes das 17h, quando a recepção fecha.",
        links: [{ kind: "maps", href: maps(LONDON_HOTEL) }],
      },
      {
        time: "10h30",
        title: "Thameslink até London Bridge",
        text: "De Cricklewood até London Bridge, direto, em uns 35 minutos. O Borough Market fica do lado da estação.",
        links: [
          { kind: "maps", label: "Hotel → Borough Market", href: directions(LONDON_HOTEL, "Borough Market, London") },
        ],
      },
      {
        time: "11h",
        title: "Borough Market e Southwark Cathedral",
        text: "Barracas de comida, queijos e doces, com almoço antecipado por aqui. A Southwark Cathedral, do lado do mercado, tem entrada livre.",
        note: "Na véspera de Natal o mercado funciona das 8h às 15h e fecha de 25 a 27/12.",
        links: [
          { kind: "site", href: "https://boroughmarket.org.uk/" },
          { kind: "maps", href: maps("Borough Market, London") },
        ],
      },
      {
        time: "12h45",
        title: "St Dunstan in the East e Leadenhall Market",
        text: "O jardim entre as ruínas de uma igreja gótica e o mercado vitoriano coberto, com teto ornamentado e decoração de Natal. Os dois ficam a 10 minutos a pé um do outro.",
        links: [
          { kind: "maps", label: "St Dunstan", href: maps("St Dunstan in the East Church Garden, London") },
          { kind: "maps", label: "Leadenhall", href: maps("Leadenhall Market, London") },
        ],
      },
      {
        time: "14h",
        title: "Tower Bridge e Torre de Londres",
        text: "Caminhada pela ponte e a Torre de Londres por fora. Depois, metrô de Tower Hill até Westminster (District/Circle line, uns 15 minutos).",
        links: [
          { kind: "site", href: "https://www.towerbridge.org.uk/" },
          { kind: "maps", href: maps("Tower Bridge, London") },
        ],
      },
      {
        time: "15h30",
        title: "London Eye no pôr do sol",
        text: "Volta de 30 minutos na roda-gigante, pegando o pôr do sol das 15h55 e a cidade acendendo.",
        note: "Abre na véspera com horário reduzido. Comprar o ingresso com horário marcado antes.",
        links: [
          { kind: "tickets", href: "https://www.londoneye.com/" },
          { kind: "maps", href: maps("London Eye") },
        ],
      },
      {
        time: "16h30",
        title: "Southbank Centre Winter Market",
        text: "Feira de Natal à beira do Tâmisa, do lado da London Eye, com bebidas quentes e lembranças.",
        links: [
          { kind: "site", href: "https://www.southbankcentre.co.uk/" },
          { kind: "maps", href: maps("Southbank Centre Winter Market, London") },
        ],
      },
      {
        time: "17h30",
        title: "Caminhada das luzes de Natal",
        text: "Westminster Bridge, Trafalgar Square com a árvore norueguesa, Covent Garden, Carnaby Street e Regent Street. Uns 3 km a pé, todos iluminados.",
        note: "As lojas fecham cedo na véspera, mas as luzes ficam acesas.",
        links: [
          { kind: "maps", label: "Trafalgar Square", href: maps("Trafalgar Square, London") },
          { kind: "maps", label: "Carnaby", href: maps("Carnaby Street, London") },
        ],
      },
      {
        time: "19h30",
        title: "Jantar no Soho",
        text: "Perto da Regent Street ou de Covent Garden. Reserve ou chegue cedo: muitos lugares fecham antes do normal.",
      },
    ],
    wayBack: {
      route: "Da Oxford Circus: Bakerloo line até Baker Street e troca para a Jubilee line até Kilburn. Depois, ônibus 16 ou 32 pela Kilburn High Road até Cricklewood Broadway. Uns 45 minutos.",
      tips: [
        "Na véspera de Natal metrô, trem e ônibus encerram mais cedo que o normal. Confira no app TfL Go o último horário e esteja a caminho até umas 21h.",
        "Não precisa de bilhete: passe o mesmo cartão contactless (ou o celular) na entrada. Cada pessoa usa o seu, e o gasto do dia tem teto.",
        "Plano B: Thameslink de St Pancras ou Farringdon até Cricklewood, a 5 minutos a pé do hotel.",
      ],
      link: { kind: "maps", label: "Rota de transporte", href: directions("Oxford Circus, London", LONDON_HOTEL) },
    },
    tip: "Antes de voltar, compre o café da manhã e lanches para o dia 25: o hotel não serve refeições e os mercados fecham cedo hoje e não abrem no Natal.",
  },
  {
    id: "2026-12-25",
    date: "25/12",
    dayNumber: 25,
    weekday: "Sexta-feira",
    cities: ["london"],
    title: "Natal no centro de Londres",
    goal: "A corrida de natação no Hyde Park, a missa de Natal, Westminster e as luzes, com a cidade vazia.",
    wayThere: {
      route: "Sem transporte público no Natal. Uber, Bolt ou FreeNow do hotel até o Hyde Park, uns 20 a 25 minutos (£20 a £35 o carro).",
      tips: [
        "Peça o carro com 15 minutos de folga: há menos motoristas no dia 25.",
      ],
      link: { kind: "maps", label: "Rota até o Hyde Park", href: directions(LONDON_HOTEL, "Serpentine, Hyde Park, London", "driving") },
    },
    stops: [
      {
        time: "8h30",
        title: "Uber ou Bolt até o Hyde Park",
        text: "Sem transporte público no Natal: um carro para os três, uns 20 a 25 minutos. Conte £20 a £35 com a tarifa dinâmica.",
        note: "Compare Uber, Bolt e FreeNow na hora. Peça o carro com uns 15 minutos de folga: tem menos motoristas hoje.",
      },
      {
        time: "9h",
        title: "Peter Pan Cup no Serpentine",
        text: "A corrida de natação de Natal no lago do Hyde Park, que acontece desde 1864. Só os sócios do clube nadam, mas qualquer um assiste da margem, de graça.",
        links: [{ kind: "maps", href: maps("Serpentine Swimming Club, Hyde Park, London") }],
      },
      {
        time: "10h",
        title: "Hyde Park, Green Park e Buckingham Palace",
        text: "Caminhada pelos parques até o palácio. Fachada e portões, sem troca da guarda no Natal.",
        links: [
          { kind: "site", href: "https://www.royalparks.org.uk/" },
          { kind: "maps", href: maps("Buckingham Palace, London") },
        ],
      },
      {
        time: "11h",
        title: "St James's Park",
        text: "O lago, as pontes e os prédios históricos ao fundo. Da ponte do lago, a vista do palácio.",
        links: [{ kind: "maps", href: maps("St James's Park, London") }],
      },
      {
        time: "12h",
        title: "Missa de Natal na Westminster Cathedral",
        text: "A catedral católica de Londres, a 10 minutos a pé do palácio. Missa de Natal com coro, que cumpre o preceito do dia.",
        note: "Nos anos anteriores houve missas às 8h, 10h e 12h. Confira o horário de 2026 no site e chegue uns 20 minutos antes.",
        links: [
          { kind: "site", href: "https://westminstercathedral.org.uk/" },
          { kind: "maps", href: maps("Westminster Cathedral, London") },
        ],
      },
      {
        time: "13h30",
        title: "Almoço de Natal reservado",
        text: "Um Christmas roast tradicional: carne assada, batatas, legumes e molho.",
        note: "Reservar com antecedência, de preferência perto de Westminster. Não deixe para o dia.",
      },
      {
        time: "15h",
        title: "Big Ben, Westminster Abbey e Westminster Bridge",
        text: "Parlamento e abadia por fora e o pôr do sol das 15h55 sobre o Tâmisa, da ponte.",
        links: [{ kind: "maps", href: maps("Big Ben, London") }],
      },
      {
        time: "16h30",
        title: "Trafalgar Square e as luzes",
        text: "A árvore de Natal norueguesa e depois Covent Garden, Regent Street e Carnaby, que continuam iluminadas no Natal. Tudo a pé.",
        links: [
          { kind: "maps", label: "Trafalgar Square", href: maps("Trafalgar Square, London") },
          { kind: "maps", label: "Covent Garden", href: maps("Covent Garden, London") },
        ],
      },
      {
        time: "18h30",
        title: "Jantar em Chinatown",
        text: "Os restaurantes chineses da Gerrard Street abrem normalmente no Natal: é a tradição de quem fica em Londres.",
        note: "Pode ter fila. Chegar cedo ajuda.",
        links: [{ kind: "maps", href: maps("Gerrard Street, Chinatown, London") }],
      },
    ],
    wayBack: {
      route: "Não há metrô, trem nem ônibus no Natal. A volta de Chinatown até o hotel é de Uber, Bolt ou FreeNow: uns 25 minutos e £25 a £45 o carro, com a tarifa dinâmica da noite.",
      tips: [
        "A volta é a hora mais cara e mais disputada. Se der, peça o carro antes das 20h.",
        "Ida e volta somam mais ou menos £60 a £100 para os três, uns £20 a £35 por pessoa.",
        "As bicicletas Santander Cycles também funcionam no Natal, mas não há estações perto de Cricklewood.",
      ],
      link: { kind: "maps", label: "Rota até o hotel", href: directions("Chinatown, London", LONDON_HOTEL, "driving") },
    },
    tip: "Hoje tudo fecha: museus, mercados, London Eye e Winter Wonderland. O programa é ao ar livre, com a cidade vazia e iluminada.",
  },
  {
    id: "2026-12-26",
    date: "26/12",
    dayNumber: 26,
    weekday: "Sábado",
    cities: ["london", "lisbon"],
    title: "Notting Hill, Winter Wonderland e voo para Lisboa",
    goal: "Malas guardadas cedo, as casas coloridas, a Winter Wonderland e as liquidações do Boxing Day antes do voo noturno.",
    wayThere: {
      route: "Saída às 7h30. O ônibus 16 para na Cricklewood Broadway, na frente do hotel, e vai direto até Marble Arch, em uns 35 minutos. Dá para levar as malas.",
      tips: [
        "O ônibus aceita o mesmo cartão contactless ou o celular. Não aceita dinheiro.",
        "No Boxing Day o metrô e os ônibus funcionam com horário reduzido, mas funcionam.",
      ],
      link: { kind: "maps", label: "Rota até Marble Arch", href: directions(LONDON_HOTEL, "Marble Arch, London") },
    },
    stops: [
      {
        time: "7h30",
        title: "Check-out e ônibus 16",
        text: "Deixar a chave na caixa de express check-out do hotel, já que a recepção só abre às 10h. O ônibus 16 para na Cricklewood Broadway e vai direto até Marble Arch, em uns 35 minutos.",
        links: [
          { kind: "maps", label: "Hotel → Marble Arch", href: directions(LONDON_HOTEL, "Marble Arch, London") },
        ],
      },
      {
        time: "8h15",
        title: "Malas no guarda-volumes",
        text: "Num guarda-volumes perto de Marble Arch, reservado antes pelo Stasher ou pelo Bounce.",
        note: "Confira se o lugar escolhido abre cedo no Boxing Day.",
      },
      {
        time: "8h30",
        title: "Notting Hill e Portobello Road",
        text: "Central line de Marble Arch até Notting Hill Gate (3 estações). As casas coloridas da Lancaster Road e da Portobello Road antes de encher.",
        note: "É Boxing Day: nem todas as barracas e lojas vão abrir.",
        links: [
          { kind: "maps", label: "Portobello Road", href: maps("Portobello Road, Notting Hill, London") },
          { kind: "maps", label: "Lancaster Road", href: maps("Lancaster Road, Notting Hill, London") },
        ],
      },
      {
        time: "10h",
        title: "Hyde Park Winter Wonderland",
        text: "Atravessando os Kensington Gardens a pé (uns 25 minutos). Roda-gigante, patinação, brinquedos e feira. Abre às 10h no dia 26.",
        note: "A entrada exige ingresso com horário, mesmo gratuito. Compre antes.",
        links: [
          { kind: "tickets", href: "https://hydeparkwinterwonderland.com/" },
          { kind: "maps", href: maps("Hyde Park Winter Wonderland, London") },
        ],
      },
      { time: "12h30", title: "Almoço na Winter Wonderland ou em Marylebone" },
      {
        time: "13h30",
        title: "Liquidações do Boxing Day",
        text: "Oxford Street, Regent Street e Carnaby no primeiro dia de liquidação. Lota, então foque nas lojas que interessam.",
        links: [{ kind: "maps", href: maps("Oxford Street, London") }],
      },
      {
        time: "15h",
        title: "Covent Garden e Leicester Square",
        text: "O mercado coberto, a árvore de Natal e a feira da Leicester Square para as últimas lembranças.",
        links: [
          { kind: "site", href: "https://www.coventgarden.london/" },
          { kind: "maps", href: maps("Covent Garden Market, London") },
        ],
      },
      {
        time: "16h",
        title: "Malas e linha Victoria",
        text: "Buscar as malas em Marble Arch, Central line até Oxford Circus e linha Victoria até Tottenham Hale (uns 15 minutos).",
        links: [
          { kind: "maps", label: "Marble Arch → Tottenham Hale", href: directions("Marble Arch, London", "Tottenham Hale station, London") },
        ],
      },
      {
        time: "≈ 17h",
        title: "Stansted Express de Tottenham Hale",
        text: "Confirmado pela National Rail: no sábado 26/12 o Stansted Express funciona, mas só entre Tottenham Hale e o aeroporto, a cada 30 minutos. Não sai da Liverpool Street nesse dia (obras na linha). Uns 40 minutos até Stansted.",
        bullets: [
          "Pegue qualquer trem entre 16h30 e 17h30. Os horários exatos do dia saem no planejador da National Rail perto da data.",
          "Ticket: Tottenham Hale → Stansted Airport, comprado antes no site ou app do Stansted Express. O cartão contactless do metrô não vale até Stansted.",
          "Se o ticket for de Liverpool Street, ele vale no metrô até Tottenham Hale sem pagar a mais.",
          "Na estação, siga as placas Stansted Express / Greater Anglia. É a mesma estação da linha Victoria.",
        ],
        note: "A Elizabeth line não funciona no dia 26 e o metrô roda em horário reduzido. Se algo atrasar, pegue o trem seguinte: chegar a Stansted até as 18h dá folga.",
        links: [
          {
            kind: "site",
            label: "Fonte: aviso de 26/12",
            href: "https://www.nationalrail.co.uk/engineering-works/stansted-express-london-liverpool-street-and-tottenham-hale-20261226/",
          },
          {
            kind: "site",
            label: "Fonte: Stansted Express no Natal",
            href: "https://www.nationalrail.co.uk/travel-information/bank-holiday-information-stansted-express/",
          },
          { kind: "site", label: "Planejador National Rail", href: "https://www.nationalrail.co.uk/" },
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
    tip: "Se a Winter Wonderland estiver muito cheia, troque por mais tempo em Notting Hill e saia mais cedo para Tottenham Hale.",
  },
  {
    id: "2026-12-27",
    date: "27/12",
    dayNumber: 27,
    weekday: "Domingo",
    cities: ["lisbon"],
    title: "Missa no Rossio e a Baixa iluminada",
    goal: "Primeiro dia em Lisboa com calma, depois da chegada à meia-noite. Domingo da Sagrada Família: missa ao meio-dia na Igreja de São Domingos.",
    wayThere: {
      route: "Tudo a pé: a manhã é no próprio bairro dos Anjos, e do Intendente até o Rossio são 15 minutos descendo a Rua da Palma.",
      tips: [
        "Para voltar ou cortar caminho, a estação Intendente (linha verde) fica a 2 minutos da guesthouse.",
        "O cartão Navegante comprado no aeroporto serve para metrô, ônibus e elétricos.",
      ],
      link: { kind: "maps", label: "Rota até o Rossio", href: directions(LISBON_HOTEL_1, "Praça do Rossio, Lisboa") },
    },
    stops: [
      {
        time: "10h30",
        title: "Manhã sem pressa nos Anjos",
        text: "Café e pastel de nata pelo bairro. Às 11h30, desçam a pé até o Rossio: uns 15 minutos pela Rua da Palma.",
        links: [
          { kind: "maps", label: "Rota até o Rossio", href: directions(LISBON_HOTEL_1, "Praça do Rossio, Lisboa") },
          { kind: "site", label: "Metro de Lisboa", href: "https://www.metrolisboa.pt/" },
        ],
      },
      {
        time: "12h",
        title: "Missa na Igreja de São Domingos",
        text: "Missa dominical numa das igrejas mais antigas de Lisboa, colada ao Rossio. Por dentro ainda tem as paredes marcadas pelo incêndio de 1959. Cumpre o preceito do domingo.",
        bullets: [
          "Domingo tem missa às 12h e às 18h. A igreja abre uma hora antes.",
          "Se a manhã atrasar, a das 18h é o plano B, no lugar do pôr do sol.",
        ],
        note: "Horário oficial em vigor desde setembro de 2024. Confira no site na semana da viagem, porque no Natal pode mudar.",
        links: [
          { kind: "site", label: "Horários das missas", href: "https://igrejasaodomingos.pt/horarios-das-celebracoes/" },
          { kind: "maps", href: maps("Igreja de São Domingos, Largo de São Domingos, Lisboa") },
        ],
      },
      {
        time: "13h15",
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
    wayThere: {
      route: "Saída às 6h45, a pé: 15 minutos descendo da Rua dos Anjos até a Praça dos Restauradores, pela Rua da Palma e a Praça da Figueira.",
      tips: [
        "O metrô só abre às 6h30 e não compensa para esse trecho curto.",
        "Se estiver chovendo, Intendente → Baixa-Chiado (linha verde) e troca para a azul até Restauradores, uma estação.",
      ],
      link: { kind: "maps", label: "Rota até os Restauradores", href: directions(LISBON_HOTEL_1, "Praça dos Restauradores 24, 1250-096 Lisboa") },
    },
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
        text: "Buscar as malas na O Elétrico e seguir de metrô até a Guesthouse XANA, também em Arroios.",
        links: [
          { kind: "maps", label: "Rota até a XANA", href: directions(LISBON_HOTEL_1, LISBON_HOTEL_2) },
        ],
      },
      {
        time: "≈ 19h",
        title: "Check-in na Guesthouse XANA",
        text: "Apartamento de 1 quarto com cozinha, máquina de lavar e sofá-cama, perto da Praça do Chile. Jantar por perto.",
        note: "O check-in vai só até as 21h. Avisar a XANA do horário de chegada com antecedência.",
        links: [{ kind: "maps", href: maps(LISBON_HOTEL_2) }],
      },
    ],
    wayBack: {
      route: "Da Praça dos Restauradores: 15 minutos a pé até a O Elétrico para pegar as malas. Depois, estação Intendente (a 2 minutos) e linha verde (direção Telheiras) duas estações até Arroios. Dali são 5 minutos a pé até a XANA. Uns 20 minutos com as malas.",
      tips: [
        "Sem baldeação: Intendente e Arroios estão na mesma linha verde.",
        "Dá para ir a pé com as malas (uns 20 minutos subindo a Avenida Almirante Reis), mas o metrô poupa a ladeira.",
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
    wayThere: {
      route: "Saída às 8h45. 5 minutos a pé até a estação Arroios e linha verde direto até Cais do Sodré, sem baldeação (uns 15 minutos). Ali, trem da linha de Cascais até Belém (uns 7 minutos) e 10 minutos a pé até os Jerónimos. Conte 45 minutos.",
      tips: [
        "Na linha de Cascais, confira no painel se o trem para em Belém: os rápidos pulam algumas estações. Os que vão até Oeiras param em todas.",
        "O cartão Navegante em modo Zapping vale no metrô e no trem.",
        "Alternativa mais turística: elétrico 15E da Praça da Figueira até Belém, mais lento e lotado.",
      ],
      link: { kind: "maps", label: "Rota até os Jerónimos", href: directions(LISBON_HOTEL_2, "Mosteiro dos Jerónimos, Lisboa") },
    },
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
      route: "Do Time Out Market: estação Cais do Sodré, do outro lado da rua, e linha verde (direção Telheiras) direto até Arroios, sem baldeação. Uns 15 minutos, mais 5 a pé.",
      tips: [
        "Da LX Factory até o Cais do Sodré, o elétrico 15E ou o trem de Alcântara-Mar fazem o caminho em 10 minutos.",
      ],
      link: { kind: "maps", label: "Rota de transporte", href: directions("Time Out Market Lisboa", LISBON_HOTEL_2) },
    },
    tip: "Vá cedo: depois das 11h os Jerónimos lotam.",
  },
  {
    id: "2026-12-30",
    date: "30/12",
    dayNumber: 30,
    weekday: "Quarta-feira",
    cities: ["lisbon"],
    title: "Alfama, castelo e réveillon antecipado",
    goal: "A Lisboa antiga de manhã e o último jantar da viagem ao som do fado.",
    wayThere: {
      route: "Saída às 8h05. 5 minutos a pé até a estação Arroios e linha verde (direção Cais do Sodré) três estações até Martim Moniz. O elétrico 28 sai da própria praça. Uns 15 minutos.",
      tips: [
        "Pegue o elétrico 28 no ponto final do Martim Moniz: é o único jeito de ir sentado.",
        "O elétrico aceita o cartão Navegante. Pagar a bordo sai bem mais caro.",
      ],
      link: { kind: "maps", label: "Rota até o Martim Moniz", href: directions(LISBON_HOTEL_2, "Martim Moniz, Lisboa") },
    },
    stops: [
      {
        time: "8h30",
        title: "Elétrico 28",
        text: "Embarque no ponto final do Martim Moniz, antes da fila, e desça perto do castelo.",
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
        note: "Reservar. Voltar até 22h30: o transfer para o aeroporto passa a partir de 1h.",
        links: [
          { kind: "site", label: "Clube de Fado", href: "https://www.clube-de-fado.com/" },
          { kind: "maps", href: maps("Clube de Fado, Alfama, Lisboa") },
        ],
      },
    ],
    wayBack: {
      route: "Do jantar com fado: 10 minutos a pé descendo até a estação Terreiro do Paço, linha azul uma estação até Baixa-Chiado e troca para a linha verde (direção Telheiras) até Arroios. Uns 20 minutos, mais 5 a pé.",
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
    wayThere: {
      route: "Transfer privativo reservado: o motorista busca na porta da Guesthouse XANA entre 1h e 1h30.",
    },
    stops: [
      {
        time: "1h",
        title: "Transfer privativo até o aeroporto",
        text: "Carro da Tour de Lisboa, porta a porta, para os três e até 3 malas. O motorista chega entre 1h e 1h30 e espera no máximo 15 minutos.",
        bullets: [
          "Estar na porta do prédio às 0h45, já com as chaves entregues como combinado com a XANA.",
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
