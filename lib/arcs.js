export const DBZ_FILLER_EPISODES = new Set([
  9, 10, 11, 12, 13, 14, 15, 16, 39, 40, 41, 42, 43, 44,
  100, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117,
  124, 125, 170, 171, 172, 173, 174, 195, 196, 197, 198, 199,
  200, 201, 202, 203, 204, 274, 288,
]);

export const ARCS_BY_SAGA = {
  db: [
    {
      id: "pilaf",
      name: "Saga de Pilaf",
      from: 1,
      to: 13,
      summary:
        "Goku conoce a Bulma y comienza la búsqueda original de las siete Esferas del Dragón mientras enfrentan a Oolong, Yamcha y la banda de Pilaf.",
    },
    {
      id: "torneo-21",
      name: "21° Torneo de Artes Marciales",
      from: 14,
      to: 28,
      summary:
        "Goku y Krilin entrenan con el Maestro Roshi y ponen a prueba su fuerza por primera vez en el Gran Torneo de Artes Marciales.",
    },
    {
      id: "patrulla-roja",
      name: "Saga de la Patrulla Roja",
      from: 29,
      to: 68,
      summary:
        "En su nueva búsqueda de las esferas, Goku se enfrenta al ejército de la Patrulla Roja y a mercenarios como Tao Pai Pai.",
    },
    {
      id: "uranai-baba",
      name: "Saga de Uranai Baba",
      from: 69,
      to: 83,
      summary:
        "Para localizar la última esfera y revivir al padre de Upa, Goku y sus amigos superan los cinco combates del palacio de Uranai Baba.",
    },
    {
      id: "torneo-22",
      name: "22° Torneo de Artes Marciales",
      from: 84,
      to: 101,
      summary:
        "La rivalidad entre la Escuela Tortuga y la Escuela Grulla estalla con la llegada de Ten Shin Han y Chaos.",
    },
    {
      id: "piccolo-daimaoh",
      name: "Saga de Piccolo Daimaoh",
      from: 102,
      to: 122,
      summary:
        "El tono de la serie da un giro serio cuando el rey demonio Piccolo Daimaoh despierta para dominar la Tierra.",
    },
    {
      id: "torneo-23",
      name: "23° Torneo de Artes Marciales",
      from: 123,
      to: 153,
      summary:
        "Ya como joven adulto, Goku regresa al torneo para el combate definitivo contra Piccolo Jr.",
    },
  ],
  z: [
    {
      id: "saiyajin",
      name: "Saga Saiyajin",
      from: 1,
      to: 35,
      summary:
        "La llegada de Raditz revela el origen extraterrestre de Goku y abre el camino al enfrentamiento contra Nappa y Vegeta en la Tierra.",
    },
    {
      id: "namek",
      name: "Saga de Namek",
      from: 36,
      to: 67,
      summary:
        "Gohan, Krilin y Bulma viajan al planeta Namek en busca de las Esferas del Dragón mientras las fuerzas de Freezer rastrean la misma zona.",
    },
    {
      id: "freezer",
      name: "Saga de Freezer",
      from: 68,
      to: 107,
      summary:
        "Los Guerreros Z desafían al emperador del universo en Namek y se desata la legendaria transformación del Super Saiyajin.",
    },
    {
      id: "garlic-jr",
      name: "Saga de Garlic Jr.",
      from: 108,
      to: 117,
      isFillerArc: true,
      summary:
        "Arco de relleno exclusivo del anime donde Gohan, Piccolo y Krilin protegen el Templo Sagrado de la Niebla Aqua.",
    },
    {
      id: "androides",
      name: "Saga de los Androides",
      from: 118,
      to: 139,
      summary:
        "Un guerrero del futuro advierte sobre los androides del Dr. Gero y la línea temporal cambia para siempre.",
    },
    {
      id: "cell",
      name: "Saga de Cell",
      from: 140,
      to: 165,
      summary:
        "El bioandroide Cell busca absorber a los androides 17 y 18 para alcanzar su forma perfecta y someter al planeta.",
    },
    {
      id: "juegos-cell",
      name: "Juegos de Cell",
      from: 166,
      to: 194,
      summary:
        "El torneo definitivo organizado por Cell obliga a Goku y Gohan a llevar el poder del Super Saiyajin a un nuevo límite.",
    },
    {
      id: "otro-mundo",
      name: "Torneo del Otro Mundo",
      from: 195,
      to: 199,
      isFillerArc: true,
      summary:
        "Breve arco exclusivo del anime en el que Goku compite contra luchadores de las cuatro galaxias, incluido Paikuhan.",
    },
    {
      id: "gran-saiyaman",
      name: "Gran Saiyaman y 25° Torneo",
      from: 200,
      to: 219,
      summary:
        "Siete años después de Cell, Gohan asiste a la preparatoria y toda la familia se reúne para un nuevo torneo de artes marciales.",
    },
    {
      id: "majin-boo",
      name: "Saga de Majin Boo",
      from: 220,
      to: 253,
      summary:
        "El mago Babidi despierta a Majin Boo y los héroes descubren nuevas técnicas como el Super Saiyajin 3.",
    },
    {
      id: "fusion-kid-boo",
      name: "Fusión y Kid Boo",
      from: 254,
      to: 291,
      summary:
        "Gotenks, Gohan definitivo y Vegetto luchan por frenar la forma más peligrosa de Majin Boo hasta la Genkidama final.",
    },
  ],
  gt: [
    {
      id: "esferas-negras",
      name: "Saga de las Esferas Negras",
      from: 1,
      to: 16,
      summary:
        "Goku vuelve a ser niño por un deseo accidental y viaja por el espacio junto a Trunks y Pan para recuperar las Esferas de Estrella Negra.",
    },
    {
      id: "baby",
      name: "Saga de Baby",
      from: 17,
      to: 40,
      summary:
        "El parásito tsufur Baby invade la Tierra y posee a los guerreros, empujando a Goku a alcanzar el Super Saiyajin 4.",
    },
    {
      id: "super-17",
      name: "Saga de Super 17",
      from: 41,
      to: 47,
      summary:
        "Los doctores Gero y Myuu abren una grieta entre el infierno y la Tierra para fusionar dos versiones del Androide 17.",
    },
    {
      id: "dragones-oscuros",
      name: "Saga de los Dragones Oscuros",
      from: 48,
      to: 64,
      summary:
        "La energía negativa acumulada en las Esferas del Dragón despierta a siete dragones malignos liderados por Omega Shenron.",
    },
  ],
  kai: [
    {
      id: "kai-saiyajin",
      name: "Saga Saiyajin (Kai)",
      from: 1,
      to: 17,
      summary:
        "Edición remasterizada y sin relleno de la llegada de Raditz, el entrenamiento y la batalla contra Vegeta.",
    },
    {
      id: "kai-namek-freezer",
      name: "Saga de Namek y Freezer (Kai)",
      from: 18,
      to: 54,
      summary:
        "El viaje a Namek y el duelo contra Freezer con ritmo fiel al manga original.",
    },
    {
      id: "kai-androides-cell",
      name: "Saga de los Androides y Cell (Kai)",
      from: 55,
      to: 98,
      summary:
        "Desde la advertencia de Trunks del futuro hasta el desenlace de los Juegos de Cell sin episodios de relleno.",
    },
    {
      id: "kai-majin-boo",
      name: "Saga de Majin Boo (Final Chapters)",
      from: 99,
      to: 167,
      summary:
        "Los capítulos finales remasterizados de Dragon Ball Z con el torneo, Babidi, Majin Boo y la batalla final.",
    },
  ],
  super: [
    {
      id: "batalla-dioses",
      name: "Saga de la Batalla de los Dioses",
      from: 1,
      to: 14,
      summary:
        "Bills, el Dios de la Destrucción del Universo 7, despierta en busca del Super Saiyajin Dios.",
    },
    {
      id: "resurreccion-freezer",
      name: "Saga de la Resurrección de Freezer",
      from: 15,
      to: 27,
      summary:
        "Freezer vuelve a la vida con una nueva transformación dorada mientras Goku y Vegeta dominan el Super Saiyajin Blue.",
    },
    {
      id: "torneo-universo-6",
      name: "Torneo del Universo 6",
      from: 28,
      to: 46,
      summary:
        "Champa y Bills organizan un torneo entre universos gemelos donde debutan Hit y Cabba.",
    },
    {
      id: "goku-black",
      name: "Saga de Trunks del Futuro y Goku Black",
      from: 47,
      to: 76,
      summary:
        "Trunks regresa desde un futuro devastado por Goku Black y Zamasu, un enemigo inmortal que amenaza toda la línea temporal.",
    },
    {
      id: "torneo-poder",
      name: "Saga de la Supervivencia Universal",
      from: 77,
      to: 131,
      summary:
        "Ocho universos combaten en el Torneo del Poder por su supervivencia, con el debut del Ultra Instinto.",
    },
  ],
  heroes: [
    {
      id: "prision-planetaria",
      name: "Prisión Planetaria",
      from: 1,
      to: 6,
      summary:
        "Fu encierra guerreros de distintas líneas temporales para experimentar con la energía de las esferas especiales.",
    },
    {
      id: "conflicto-universal",
      name: "Conflicto Universal",
      from: 7,
      to: 19,
      summary:
        "Hearts y los Guerreros del Área Central intentan derrocar a los dioses en una historia promocional alternativa.",
    },
    {
      id: "genesis-universal",
      name: "Génesis Universal",
      from: 20,
      to: 32,
      summary:
        "El Árbol del Universo amenaza con destruir los mundos mientras las patrullas del tiempo intervienen.",
    },
    {
      id: "nuevo-espacio-tiempo",
      name: "Nuevo Espacio-Tiempo",
      from: 33,
      to: 60,
      summary:
        "Goku y Vegeta quedan atrapados en una realidad espejo donde regresan viejos rivales con formas alternativas.",
    },
  ],
};

export function getEpisodeArc(capitulo) {
  if (!capitulo) return null;
  const list = ARCS_BY_SAGA[capitulo.saga];
  if (!list || !capitulo.numero || capitulo.numero === 9999) return null;
  const match = list.find((arc) => capitulo.numero >= arc.from && capitulo.numero <= arc.to);
  if (match) return match;
  return null;
}

export function isDbzFiller(capitulo) {
  if (!capitulo || capitulo.saga !== "z" || !capitulo.numero || capitulo.numero === 9999) {
    return false;
  }
  return DBZ_FILLER_EPISODES.has(Number(capitulo.numero));
}

export function getEpisodeAudioLabel(capitulo) {
  if (!capitulo) return "Audio Latino";
  if (capitulo.categoriaSlug === "dragon-ball-super-sub" || /\bsub\b/i.test(capitulo.titulo || "")) {
    return "Japonés subtitulado";
  }
  if (capitulo.saga === "heroes") {
    return "Subtitulado / Latino";
  }
  return "Audio Latino";
}

export function getRelatedGuideForSaga(saga) {
  const map = {
    db: {
      href: "/blog/orden-cronologico-dragon-ball/",
      label: "Orden cronológico completo para ver Dragon Ball",
    },
    z: {
      href: "/blog/capitulos-de-relleno-dragon-ball-z/",
      label: "Guía de capítulos de relleno de Dragon Ball Z",
    },
    kai: {
      href: "/blog/dragon-ball-z-vs-dragon-ball-kai/",
      label: "Dragon Ball Z vs Dragon Ball Kai: diferencias reales",
    },
    super: {
      href: "/blog/guia-sagas-dragon-ball-super/",
      label: "Guía completa de las sagas de Dragon Ball Super",
    },
    gt: {
      href: "/blog/orden-cronologico-dragon-ball/",
      label: "Dónde encaja Dragon Ball GT en la cronología",
    },
    peliculas: {
      href: "/blog/peliculas-canon-de-dragon-ball/",
      label: "¿Qué películas de Dragon Ball son canon y cuáles no?",
    },
    heroes: {
      href: "/blog/peliculas-canon-de-dragon-ball/",
      label: "Diferencia entre historias canon y alternativas",
    },
  };
  return map[saga] || map.db;
}

export function groupCapitulosByArc(capitulos, saga) {
  const arcDefs = ARCS_BY_SAGA[saga];
  if (!arcDefs || !arcDefs.length) {
    return [
      {
        id: "todos",
        name: "Catálogo completo",
        summary: "",
        items: capitulos,
      },
    ];
  }

  const buckets = arcDefs.map((arc) => ({
    ...arc,
    items: [],
  }));
  const extras = [];

  for (const cap of capitulos) {
    const num = Number(cap.numero);
    if (Number.isFinite(num) && num > 0 && num < 9999) {
      const target = buckets.find((b) => num >= b.from && num <= b.to);
      if (target) {
        target.items.push(cap);
        continue;
      }
    }
    extras.push(cap);
  }

  const nonEmpty = buckets.filter((b) => b.items.length > 0);
  if (extras.length > 0) {
    nonEmpty.push({
      id: "extras",
      name: "Especiales, artículos y otros registros",
      summary: "Publicaciones adicionales relacionadas con esta saga.",
      items: extras,
    });
  }

  return nonEmpty;
}
