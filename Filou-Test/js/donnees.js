/* Filou lit — données du jeu (V2)
   Progression calquée sur « J'apprends à lire avec Sami et Julie » (Hachette), pages 7 à 30 puis 40 à 46 (+ défi f/v, p. 88).
   Notation des mots : [x] = lettre muette (affichée en gris). */
"use strict";

var FILOU_DATA = (function () {

  /* ---------- Mondes ---------- */
  const MONDES = [
    { n: 1, nom: "Le jardin des voyelles", decor: "jardin" },
    { n: 2, nom: "La forêt des syllabes", decor: "foret" },
    { n: 3, nom: "La plage des sons", decor: "plage" },
    { n: 4, nom: "La montagne enneigée", decor: "montagne" },
    { n: 5, nom: "La ferme", decor: "ferme" },
    { n: 6, nom: "Le château enchanté", decor: "chateau" },
    { n: 7, nom: "Le voyage dans l'espace", decor: "espace" },
  ];

  /* ---------- Niveaux (une leçon du manuel = un niveau) ----------
     type : voyelle | consonne | groupe | outil | revision
     g : graphèmes appris dans la leçon ; dire : ce que la voix dit pour le son ;
     exemple : mot où l'on entend le son (dit à voix haute, jamais affiché) ;
     groupe : consonne + r ou l lues ensemble (lie = r ou l ; syllabes = exemples dits à l'intro) ;
     nom : libellé complet (espace parent) quand titre est abrégé sur la carte.
     On ajoute toujours les niveaux À LA FIN : la progression sauvegardée repose sur leur position. */
  const NIVEAUX = [
    { id: "a",  monde: 1, type: "voyelle",  g: ["a"],      titre: "a",      page: 7,  dire: "a",  exemple: "ananas" },
    { id: "i",  monde: 1, type: "voyelle",  g: ["i", "y"], titre: "i y",    page: 8,  dire: "i",  exemple: "île" },
    { id: "o",  monde: 1, type: "voyelle",  g: ["o"],      titre: "o",      page: 9,  dire: "o",  exemple: "moto" },
    { id: "u",  monde: 1, type: "voyelle",  g: ["u"],      titre: "u",      page: 10, dire: "u",  exemple: "lune" },
    { id: "e",  monde: 1, type: "voyelle",  g: ["e"],      titre: "e",      page: 11, dire: "eu", exemple: "le petit" },
    { id: "é",  monde: 1, type: "voyelle",  g: ["é"],      titre: "é",      page: 12, dire: "é",  exemple: "bébé" },
    { id: "è",  monde: 1, type: "voyelle",  g: ["è", "ê"], titre: "è ê",    page: 13, dire: "è",  exemple: "fête" },
    { id: "R1", monde: 1, type: "revision", g: [],         titre: "Révision", page: 14 },
    { id: "s",  monde: 2, type: "consonne", g: ["s"],      titre: "s",      page: 16, exemple: "sirène" },
    { id: "l",  monde: 2, type: "consonne", g: ["l"],      titre: "l",      page: 17, exemple: "lune" },
    { id: "r",  monde: 2, type: "consonne", g: ["r"],      titre: "r",      page: 18, exemple: "rire" },
    { id: "n",  monde: 2, type: "consonne", g: ["n"],      titre: "n",      page: 19, exemple: "nid" },
    { id: "m",  monde: 2, type: "consonne", g: ["m"],      titre: "m",      page: 20, exemple: "mamie" },
    { id: "et", monde: 2, type: "outil",    g: [],         titre: "et est", page: 21, outils: ["et", "est"] },
    { id: "R2", monde: 2, type: "revision", g: [],         titre: "Révision", page: 22 },
    { id: "f",  monde: 3, type: "consonne", g: ["f"],      titre: "f",      page: 24, exemple: "fusée" },
    { id: "v",  monde: 3, type: "consonne", g: ["v"],      titre: "v",      page: 25, exemple: "vélo" },
    { id: "p",  monde: 3, type: "consonne", g: ["p"],      titre: "p",      page: 26, exemple: "pomme" },
    { id: "b",  monde: 3, type: "consonne", g: ["b"],      titre: "b",      page: 27, exemple: "bébé" },
    { id: "t",  monde: 3, type: "consonne", g: ["t"],      titre: "t",      page: 28, exemple: "tomate" },
    { id: "d",  monde: 3, type: "consonne", g: ["d"],      titre: "d",      page: 29, exemple: "dé" },
    { id: "R3", monde: 3, type: "revision", g: [],         titre: "Révision", page: 30 },
    { id: "z",  monde: 4, type: "consonne", g: ["z"],      titre: "z",      page: 40, exemple: "zéro" },
    { id: "pr", monde: 4, type: "groupe", lie: "r", g: ["pr", "br", "tr", "dr", "cr", "gr", "fr", "vr"], titre: "pr br…",
      nom: "pr br tr dr cr gr fr vr", page: 42, syllabes: ["pra", "bra", "tra", "cra"] },
    { id: "pl", monde: 4, type: "groupe", lie: "l", g: ["pl", "bl", "cl", "gl", "fl", "vl"], titre: "pl bl…",
      nom: "pl bl cl gl fl vl", page: 44, syllabes: ["pla", "bla", "cla", "fla"] },
    { id: "R4", monde: 4, type: "revision", g: [],         titre: "Révision", page: 48 },
    // ---- V3 : pages 32 à 38 (vues en classe avant z, mais ajoutées ici : la sauvegarde repose sur la position) ----
    // type son : graphème de plusieurs lettres ou lecture selon la lettre qui suit ; intro : ce que Filou dit
    // (jamais le nom des lettres) ; montre : graphèmes affichés sur la carte de présentation ;
    // syllabes: false = pas de syllabe isolée pour ce son (les exercices passent par des mots).
    { id: "c",  monde: 5, type: "consonne", g: ["c", "qu", "k", "q"], titre: "c q k", nom: "c qu k", page: 32, exemple: "coq",
      montre: ["c", "qu", "k"] },
    { id: "g",  monde: 5, type: "consonne", g: ["g", "gu"], titre: "g",   page: 33, exemple: "gâteau" },
    { id: "ch", monde: 5, type: "consonne", g: ["ch", "h"], titre: "ch h", page: 34, exemple: "chat" },
    { id: "j",  monde: 5, type: "consonne", g: ["j"],      titre: "j",    page: 35, exemple: "jus" },
    { id: "les", monde: 5, type: "outil",   g: [],         titre: "les des…", nom: "les des mes tes ses", page: 36,
      outils: ["les", "des", "mes", "tes", "ses"],
      lecon: [["les", "les chats"], ["des", "des bulles"], ["mes", "mes amis"]],
      intro: "Des petits mots à bien regarder : les, des, mes, tes, ses. On les lit comme é, ou è. Comme dans les chats, des bulles, mes amis." },
    { id: "R5", monde: 5, type: "revision", g: [],         titre: "Révision", page: 38 },
    // ---- V3 : pages 49 à 55 ----
    { id: "ou", monde: 6, type: "son", g: ["ou"],          titre: "ou",   page: 49, exemple: "loup",
      intro: "Deux lettres qui se tiennent, et un seul son : ou ! Comme dans loup, poule et hibou." },
    { id: "on", monde: 6, type: "son", g: ["on", "om"],    titre: "on",   page: 50, exemple: "mouton",
      intro: "Deux lettres, un seul son, qui passe par le nez : on ! Comme dans mouton et ballon." },
    { id: "an", monde: 6, type: "son", g: ["an", "en", "am", "em"], titre: "an en", page: 51, exemple: "maman",
      intro: "Un son qui s'écrit de deux façons : an, comme dans maman, et en, comme dans dent. Ils chantent pareil !" },
    { id: "ils", monde: 6, type: "outil", g: [],           titre: "ils elles", page: 52, outils: ["ils", "elles"],
      lecon: [["ils", "ils jouent"], ["elles", "elles chantent"]],
      intro: "Deux petits mots : ils, comme dans ils jouent, et elles, comme dans elles chantent. Les lettres grises, à la fin, ne se lisent pas." },
    { id: "in", monde: 6, type: "son", g: ["in", "im"],    titre: "in",   page: 53, exemple: "lapin",
      intro: "Deux lettres, un seul son : in ! Comme dans lapin et sapin." },
    { id: "ph", monde: 6, type: "son", g: ["ph"],          titre: "ph",   page: 54, exemple: "photo", syllabes: false,
      intro: "Ces deux lettres ensemble soufflent, comme dans photo et dauphin. Elles font le même son que fusée !" },
    { id: "R6", monde: 6, type: "revision", g: [],         titre: "Révision", page: 55 },
    // ---- V3 : pages 56 à 62 ----
    { id: "oi", monde: 7, type: "son", g: ["oi", "oin"],   titre: "oi oin", page: 56, exemple: "roi",
      intro: "Deux lettres, un son qui s'envole : oi, comme dans roi et étoile. Et avec le son in à la fin : coin, loin !" },
    { id: "ai", monde: 7, type: "son", g: ["ai", "ei", "ia", "io"], titre: "ai ei", nom: "ei ai ia io ié iè", page: 57,
      exemple: "lait", syllabes: false, montre: ["ai", "ei", "ia", "io"],
      intro: "Ai et ei chantent è, comme dans lait et neige. Et quand la lettre i est suivie d'une voyelle, on les lit d'un coup : piano, radio." },
    { id: "ce", monde: 7, type: "son", g: ["ce", "ç"],     titre: "ce ci", nom: "ce ci ç", page: 58, exemple: "citron",
      montre: ["ce", "ci", "ç"],
      intro: "Attention, magie ! Devant e ou i, la lettre du coq siffle comme un serpent : ce, ci, comme dans citron et glace." },
    { id: "ge", monde: 7, type: "son", g: ["ge"],          titre: "ge gi", page: 59, exemple: "girafe",
      montre: ["ge", "gi"],
      intro: "Encore de la magie ! Devant e ou i, la lettre du gâteau chante comme dans jus : ge, gi, comme dans girafe et orange." },
    { id: "er", monde: 7, type: "son", g: ["er"],          titre: "er ez", nom: "er ier ez et", page: 60, exemple: "rocher",
      syllabes: false, montre: ["er", "ez", "et"],
      intro: "À la fin d'un mot, er, ez et et chantent é ! La dernière lettre ne se lit pas : rocher, nez, poulet." },
    { id: "gn", monde: 7, type: "son", g: ["gn"],          titre: "gn",   page: 61, exemple: "montagne", syllabes: false,
      intro: "Deux lettres, un son tout doux, comme dans montagne et araignée !" },
    { id: "R7", monde: 7, type: "revision", g: [],         titre: "Révision", page: 62 },
  ];

  /* Défis « Ne confonds pas » (pages de fin du manuel) : hors du chemin, ils ne bloquent rien.
     Ouverts dès que le niveau « apres » est réussi. paire : les deux lettres à distinguer. */
  const DEFIS = [
    { id: "fv", paire: ["f", "v"], monde: 3, apres: "v", titre: "f v", nom: "Défi f / v", page: 88,
      aide: { f: "souffle", v: "vibre" }, exemples: { f: "fusée", v: "vélo" } },
    // V3. Sans « intro », la présentation est celle de la gorge (un son souffle, l'autre vibre).
    // Avec « intro » : texte dit par Filou, et lecon = petit texte sous chaque son ; jamais le nom des lettres.
    { id: "pb", paire: ["p", "b"], monde: 3, apres: "b", titre: "p b", nom: "Défi p / b", page: 81,
      aide: { p: "souffle", b: "vibre" }, exemples: { p: "pomme", b: "bébé" } },
    { id: "td", paire: ["t", "d"], monde: 3, apres: "d", titre: "t d", nom: "Défi t / d", page: 84,
      aide: { t: "souffle", d: "vibre" }, exemples: { t: "tomate", d: "domino" } },
    { id: "db", paire: ["d", "b"], monde: 3, apres: "R3", titre: "d b", nom: "Défi d / b", page: 82,
      aide: { d: "le rond, puis le bâton", b: "le bâton, puis le rond" },
      intro: "Ne confonds pas le début de dodo et le début de bébé ! Regarde bien, de gauche à droite. Pour dodo, on trace d'abord le rond, puis le bâton. Pour bébé, d'abord le bâton, puis le rond." },
    { id: "mn", paire: ["m", "n"], monde: 2, apres: "m", titre: "m n", nom: "Défi m / n", page: 91,
      aide: { m: "bouche fermée, 3 jambes", n: "dans le nez, 2 jambes" },
      intro: "Ne confonds pas le début de mamie et le début de nid ! Pour mamie, la bouche reste fermée. Pour nid, la langue touche le haut de la bouche et le son passe par le nez. Et compte les petites jambes : trois pour mamie, deux pour nid !" },
    { id: "cg", paire: ["c", "g"], monde: 5, apres: "g", titre: "c g", nom: "Défi c / g", page: 85,
      aide: { c: "souffle", g: "vibre" }, exemples: { c: "cadeau", g: "gâteau" } },
    { id: "chj", paire: ["ch", "j"], monde: 5, apres: "j", titre: "ch j", nom: "Défi ch / j", page: 89,
      aide: { ch: "souffle", j: "vibre" }, exemples: { ch: "chat", j: "jus" } },
    { id: "ouon", paire: ["ou", "on"], monde: 6, apres: "on", titre: "ou on", nom: "Défi ou / on", page: 93,
      aide: { ou: "dans la bouche", on: "dans le nez" },
      intro: "Ne confonds pas ou, comme dans loup, et on, comme dans pont ! Bouche-toi le nez et dis-les. Ou reste dans la bouche. On passe par le nez : tu le sens vibrer !" },
    { id: "onan", paire: ["on", "an"], monde: 6, apres: "an", titre: "on an", nom: "Défi on / an", page: 92,
      aide: { on: "bouche en rond", an: "bouche grande ouverte" },
      intro: "Ne confonds pas on, comme dans pont, et an, comme dans dent ! Regarde ta bouche dans un miroir. Pour on, elle fait un petit rond. Pour an, elle s'ouvre grand !" },
  ];

  /* Prononciation des syllabes dites seules par la voix du Mac (Trouve la syllabe, Fabrique, défi).
     Dite seule, une syllabe peut être lue comme un sigle (« za » → « zone d'activité », « vo » → « V.O. »).
     Règle : un mot qui se prononce pareil quand il existe (sa → ça, pi → pie) ; sinon la voyelle prend
     un accent (à, ô, û), orthographe qui ne ressemble à aucun sigle (za → zà). Les syllabes en é
     sont gardées telles quelles (l'accent suffit) ou remplacées par un homophone (fé → fée).
     Corrigé après écoute sur le Mac (04/12/2026) : « î » est lu « i accent circonflexe » → terminaison -ie
     (zi → zie) ; dr, tl, dl étaient épelés → apostrophe (dri → d'ri, tla → t'la) ; ro → rô (o fermé).
     À valider à l'oreille : espace parent › « Écouter toutes les syllabes ».
     Un enregistrement sons/syllabes/<syllabe>.m4a passe avant. Toute syllabe de toutesSyllabes()
     (moteur.js) doit figurer ici : tests/test_moteur.js le vérifie. */
  const PRONONCE = {
    // consonne + a, i, o, u, é
    sa: "ça", si: "si", so: "seau", su: "su", sé: "sé",
    la: "là", li: "lit", lo: "lot", lu: "lu", lé: "lé",
    ra: "rat", ri: "riz", ro: "rô", ru: "rue", ré: "ré",
    na: "nà", ni: "ni", no: "nos", nu: "nu", né: "né",
    ma: "ma", mi: "mie", mo: "mot", mu: "mû", mé: "mé",
    fa: "fa", fi: "fie", fo: "faux", fu: "fut", fé: "fée",
    va: "va", vi: "vit", vo: "veau", vu: "vu", vé: "vé",
    pa: "pas", pi: "pie", po: "pot", pu: "pu", pé: "pé",
    ba: "bas", bi: "bie", bo: "beau", bu: "bu", bé: "bé",
    ta: "tas", ti: "tie", to: "tôt", tu: "tu", té: "thé",
    da: "dà", di: "dit", do: "dos", du: "du", dé: "dé",
    za: "zà", zi: "zie", zo: "zoo", zu: "zû", zé: "zé",
    // consonne + r + a, i, o, u, é
    pra: "prà", pri: "prix", pro: "prô", pru: "prû", pré: "pré",
    bra: "bras", bri: "bris", bro: "brô", bru: "bru", bré: "bré",
    tra: "trà", tri: "tri", tro: "trop", tru: "trû", tré: "tré",
    dra: "d'ra", dri: "d'ri", dro: "d'rô", dru: "d'ru", dré: "d'ré",
    cra: "crà", cri: "cri", cro: "croc", cru: "cru", cré: "crée",
    gra: "gras", gri: "gris", gro: "gros", gru: "grue", gré: "gré",
    fra: "frà", fri: "frit", fro: "frô", fru: "frû", fré: "fré",
    vra: "vrà", vri: "vrie", vro: "vrô", vru: "vrû", vré: "vré",
    // consonne + l + a, i, o, u, é (tl et dl : seulement fabriqués par erreur dans la fabrique)
    pla: "plat", pli: "pli", plo: "plot", plu: "plu", plé: "plé",
    bla: "blà", bli: "blie", blo: "blô", blu: "blû", blé: "blé",
    tla: "t'la", tli: "t'li", tlo: "t'lô", tlu: "t'lu", tlé: "t'lé",
    dla: "d'la", dli: "d'li", dlo: "d'lô", dlu: "d'lu", dlé: "d'lé",
    cla: "clà", cli: "clie", clo: "clos", clu: "clû", clé: "clé",
    gla: "glà", gli: "glie", glo: "glô", glu: "glu", glé: "glé",
    fla: "flà", fli: "flie", flo: "flot", flu: "flû", flé: "flé",
    vla: "vlà", vli: "vlie", vlo: "vlô", vlu: "vlû", vlé: "vlé",
    // V3 : c, g (durs devant a, o, u ; « ci », « gé »… possibles dans la fabrique, puis leçons ce-ci, ge-gi), ch, j
    ca: "cas", ci: "si", co: "cô", cu: "cû", cé: "sé",
    ga: "gà", gi: "j'y", go: "gô", gu: "gû", gé: "jé",
    cha: "chat", chi: "chi", cho: "chaud", chu: "chut", ché: "ché",
    ja: "jà", ji: "j'y", jo: "jô", ju: "jus", jé: "jé",
    // V3 : consonne + ou, on, an, in, oi (homophone si possible)
    sou: "sou", son: "son", san: "sang", sin: "saint", soi: "soi",
    lou: "loup", lon: "long", lan: "lent", lin: "lin", loi: "loi",
    rou: "roue", ron: "rond", ran: "rang", rin: "rein", roi: "roi",
    nou: "nous", non: "non", nan: "nan", nin: "nain", noi: "noix",
    mou: "mou", mon: "mon", man: "ment", min: "main", moi: "moi",
    fou: "fou", fon: "fond", fan: "fend", fin: "fin", foi: "foi",
    vou: "vous", von: "vont", van: "vent", vin: "vin", voi: "voix",
    pou: "pou", pon: "pont", pan: "pan", pin: "pin", poi: "pois",
    bou: "bout", bon: "bon", ban: "banc", bin: "bain", boi: "bois",
    tou: "tout", ton: "ton", tan: "temps", tin: "teint", toi: "toi",
    dou: "doux", don: "don", dan: "dent", din: "daim", doi: "doigt",
    zou: "zou", zon: "zon", zan: "zan", zin: "zain", zoi: "zoua",
    cou: "cou", con: "qu'on", can: "camp", cin: "saint", coi: "quoi",
    gou: "goût", gon: "gond", gan: "gant", gin: "geint", goi: "goua",
    chou: "chou", chon: "chon", chan: "champ", chin: "chain", choi: "choix",
    jou: "joue", jon: "jonc", jan: "gens", jin: "geint", joi: "joie",
  };

  /* Voix de Windows (Chrome sur PC) : elle lit « cas », « cô », « cû » avec le son s. Ces écritures remplacent PRONONCE sur Windows */
  const PRONONCE_WINDOWS = { ca: "ka", co: "ko", cu: "ku" };

  /* Phrase du son, dite à l'ouverture d'un niveau consonne (le Mac ne sait pas dire « fff ») */
  const INDICES = {
    s: "Le s siffle comme un serpent.",
    l: "Le l chante, la langue derrière les dents.",
    r: "Le r gratte au fond de la gorge.",
    n: "Le n chante dans le nez.",
    m: "Le m chante, la bouche fermée, comme quand c'est bon !",
    f: "Le f souffle, les dents sur la lèvre.",
    v: "Le v chante en soufflant, comme une voiture.",
    p: "Le p éclate, comme une bulle.",
    b: "Le b éclate, avec la voix.",
    t: "Le t tape, la langue derrière les dents.",
    d: "Le d tape, avec la voix.",
    z: "Le z bourdonne comme une abeille, avec la voix.",
    // V3 : sans jamais dire le nom de la lettre
    c: "Ce son claque au fond de la gorge, comme le cri du coq. Il s'écrit de trois façons !",
    g: "Ce son claque au fond de la gorge, avec la voix.",
    ch: "Ces deux lettres ensemble soufflent tout doux : chut ! Et la lettre toute seule, à côté, ne fait aucun bruit, comme dans hibou.",
    j: "Ce son chante en soufflant, avec la voix.",
  };

  /* ---------- Mots-outils (appris par cœur) : niveau à partir duquel ils sont permis ---------- */
  const OUTILS = { un: "n", et: "et", est: "et", elle: "et", avec: "v",
    les: "les", des: "les", mes: "les", tes: "les", ses: "les", ils: "ils", elles: "ils" };

  /* ---------- Mots illustrés ----------
     m : mot (muettes entre crochets), e : image. Le niveau d'apparition est calculé automatiquement. */
  const MOTS = [
    { m: "île", e: "🏝️" }, { m: "lire", e: "📖" }, { m: "rire", e: "😂" }, { m: "ri[z]", e: "🍚" },
    { m: "ra[t]", e: "🐀" }, { m: "li[t]", e: "🛏️" },
    { m: "lune", e: "🌙" }, { m: "âne", e: "🫏" }, { m: "anana[s]", e: "🍍" }, { m: "sirène", e: "🧜‍♀️" },
    { m: "ni[d]", e: "🪺" }, { m: "narine", e: "👃" },
    { m: "lama", e: "🦙" }, { m: "mur", e: "🧱" }, { m: "mamie", e: "👵" }, { m: "rame", e: "🚣" },
    { m: "larme", e: "😢" },
    { m: "fée", e: "🧚" }, { m: "fumée", e: "💨" }, { m: "fusée", e: "🚀" }, { m: "sofa", e: "🛋️" },
    { m: "fil", e: "🧵" }, { m: "forê[t]", e: "🌲" },
    { m: "vélo", e: "🚲" }, { m: "olive", e: "🫒" }, { m: "navire", e: "🚢" }, { m: "valise", e: "🧳" },
    { m: "rêve", e: "💭" }, { m: "lave", e: "🌋" }, { m: "vase", e: "🏺" }, { m: "ville", e: "🏙️" },
    { m: "élève", e: "🧑‍🎓" },
    { m: "pomme", e: "🍎" }, { m: "pile", e: "🔋" }, { m: "épée", e: "🗡️" }, { m: "puma", e: "🐆" },
    { m: "papi", e: "👴" },
    { m: "bébé", e: "👶" }, { m: "bol", e: "🥣" }, { m: "robe", e: "👗" }, { m: "bulle", e: "🫧" },
    { m: "barbe", e: "🧔" }, { m: "bus", e: "🚌" }, { m: "bobo", e: "🩹" }, { m: "balle", e: "🎾" },
    { m: "bise", e: "😘" }, { m: "robo[t]", e: "🤖" },
    { m: "tomate", e: "🍅" }, { m: "tortue", e: "🐢" }, { m: "tulipe", e: "🌷" }, { m: "moto", e: "🏍️" },
    { m: "patate", e: "🥔" }, { m: "fête", e: "🎉" }, { m: "pirate", e: "🏴‍☠️" }, { m: "tasse", e: "☕" },
    { m: "botte", e: "👢" }, { m: "patte", e: "🐾" },
    { m: "dé", e: "🎲" }, { m: "salade", e: "🥗" }, { m: "malade", e: "🤒" }, { m: "dodo", e: "😴" },
    { m: "dune", e: "🏜️" }, { m: "midi", e: "🕛" }, { m: "radar", e: "📡" },
    // Monde 4 : z, puis consonne + r, consonne + l (c et g n'existent qu'à l'intérieur de cr, gr, cl, gl)
    { m: "lézar[d]", e: "🦎" }, { m: "zéro", e: "0️⃣" },
    { m: "zèbre", e: "🦓" }, { m: "arbre", e: "🌳" }, { m: "bra[s]", e: "💪" }, { m: "brosse", e: "🪥" },
    { m: "brebi[s]", e: "🐑" }, { m: "trésor", e: "💰" }, { m: "vitre", e: "🪟" }, { m: "trapèze", e: "🤸" },
    { m: "crabe", e: "🦀" }, { m: "crêpe", e: "🥞" }, { m: "cravate", e: "👔" }, { m: "microbe", e: "🦠" },
    { m: "écrire", e: "✍️" }, { m: "tigre", e: "🐯" }, { m: "frite[s]", e: "🍟" },
    { m: "frère", e: "👦" }, { m: "livre", e: "📕" }, { m: "lèvre[s]", e: "👄" }, { m: "lièvre", e: "🐇" },
    { m: "prise", e: "🔌" }, { m: "bravo", e: "👏" }, { m: "drôle", e: "🤪" },
    { m: "plume", e: "🪶" }, { m: "plui[e]", e: "🌧️" }, { m: "planète", e: "🪐" }, { m: "pla[t]", e: "🍽️" },
    { m: "blé", e: "🌾" }, { m: "sable", e: "🏖️" }, { m: "clé", e: "🔑" }, { m: "règle", e: "📏" },
    { m: "glissade", e: "🛝" }, { m: "flûte", e: "🪈" }, { m: "flamme", e: "🔥" }, { m: "trèfle", e: "🍀" },
    // V3 · Monde 5 : c qu k, g gu, ch h, j
    { m: "coq", e: "🐓" }, { m: "cactus", e: "🌵" }, { m: "carotte", e: "🥕" }, { m: "école", e: "🏫" },
    { m: "koala", e: "🐨" }, { m: "kimono", e: "👘" }, { m: "coli[s]", e: "📦" }, { m: "tacos", e: "🌮" },
    { m: "sac", e: "👜" }, { m: "lac", e: "🏞️" }, { m: "coco", e: "🥥" }, { m: "cabane", e: "🛖" },
    { m: "cartable", e: "🎒" }, { m: "quatre", e: "4️⃣" }, { m: "piqûre", e: "💉" }, { m: "musique", e: "🎵" },
    { m: "casque", e: "⛑️" },
    { m: "gare", e: "🚉" }, { m: "légume", e: "🥦" }, { m: "guitare", e: "🎸" }, { m: "guêpe", e: "🐝" },
    { m: "bague", e: "💍" }, { m: "vague", e: "🌊" }, { m: "golf", e: "⛳" },
    { m: "cha[t]", e: "🐈" }, { m: "cheval", e: "🐎" }, { m: "chèvre", e: "🐐" }, { m: "vache", e: "🐄" },
    { m: "chemise", e: "👕" }, { m: "biche", e: "🦌" }, { m: "hache", e: "🪓" }, { m: "chocola[t]", e: "🍫" },
    { m: "flèche", e: "🏹" }, { m: "pêche", e: "🍑" }, { m: "bûche", e: "🪵" }, { m: "hélicoptère", e: "🚁" },
    { m: "hippopotame", e: "🦛" },
    { m: "judo", e: "🥋" }, { m: "ju[s]", e: "🧃" },
    // V3 · Monde 6 : ou, on, an en, in, ph
    { m: "lou[p]", e: "🐺" }, { m: "poule", e: "🐔" }, { m: "hibou", e: "🦉" }, { m: "mouche", e: "🪰" },
    { m: "roue", e: "🛞" }, { m: "chou", e: "🥬" }, { m: "souri[s]", e: "🐁" }, { m: "poupée", e: "🪆" },
    { m: "douche", e: "🚿" }, { m: "tour", e: "🗼" }, { m: "ours", e: "🐻" }, { m: "nounour[s]", e: "🧸" },
    { m: "loupe", e: "🔍" }, { m: "soupe", e: "🍲" }, { m: "boule", e: "🎱" },
    { m: "mouton", e: "🐏" }, { m: "ballon", e: "🎈" }, { m: "pon[t]", e: "🌉" }, { m: "bonbon", e: "🍬" },
    { m: "cochon", e: "🐖" }, { m: "dragon", e: "🐉" }, { m: "concombre", e: "🥒" }, { m: "melon", e: "🍈" },
    { m: "savon", e: "🧼" }, { m: "bouchon", e: "🍾" }, { m: "ron[d]", e: "⭕" }, { m: "biberon", e: "🍼" },
    { m: "maman", e: "👩" }, { m: "den[t]", e: "🦷" }, { m: "ven[t]", e: "🌬️" }, { m: "pantalon", e: "👖" },
    { m: "lampe", e: "💡" }, { m: "mancho[t]", e: "🐧" }, { m: "tente", e: "⛺" }, { m: "jambe", e: "🦵" },
    { m: "kangourou", e: "🦘" }, { m: "enfan[t]", e: "🧒" }, { m: "gan[t]", e: "🧤" }, { m: "tambour", e: "🥁" },
    { m: "plante", e: "🪴" },
    { m: "lapin", e: "🐰" }, { m: "sapin", e: "🎄" }, { m: "requin", e: "🦈" }, { m: "lutin", e: "🧝" },
    { m: "dinde", e: "🦃" }, { m: "jardin", e: "🏡" }, { m: "patin", e: "⛸️" }, { m: "matin", e: "🌅" },
    { m: "photo", e: "📷" }, { m: "phoque", e: "🦭" }, { m: "éléphan[t]", e: "🐘" }, { m: "téléphone", e: "☎️" },
    // V3 · Monde 7 : oi oin, ai ei ia io, ce ci ç, ge gi, er ez et, gn
    { m: "roi", e: "🤴" }, { m: "étoile", e: "⭐" }, { m: "poisson", e: "🐟" }, { m: "voiture", e: "🚗" },
    { m: "poire", e: "🍐" }, { m: "mouchoir", e: "🤧" }, { m: "doi[gt]", e: "☝️" }, { m: "soir", e: "🌆" },
    { m: "miroir", e: "🪞" },
    { m: "lai[t]", e: "🥛" }, { m: "balai", e: "🧹" }, { m: "fraise", e: "🍓" }, { m: "chaise", e: "🪑" },
    { m: "maison", e: "🏠" }, { m: "reine", e: "👸" }, { m: "baleine", e: "🐋" }, { m: "piano", e: "🎹" },
    { m: "radio", e: "📻" }, { m: "aigle", e: "🦅" }, { m: "diaman[t]", e: "💎" }, { m: "violon", e: "🎻" },
    { m: "aiman[t]", e: "🧲" },
    { m: "citron", e: "🍋" }, { m: "glace", e: "🍦" }, { m: "cerise", e: "🍒" }, { m: "police", e: "🚓" },
    { m: "cinéma", e: "🎬" }, { m: "pouce", e: "👍" }, { m: "limace", e: "🐌" }, { m: "glaçon", e: "🧊" },
    { m: "balance", e: "⚖️" }, { m: "cirque", e: "🎪" }, { m: "sorcière", e: "🧙" }, { m: "ambulance", e: "🚑" },
    { m: "girafe", e: "🦒" }, { m: "neige", e: "❄️" }, { m: "orange", e: "🍊" }, { m: "nuage", e: "☁️" },
    { m: "fromage", e: "🧀" }, { m: "page", e: "📄" }, { m: "bougie", e: "🕯️" }, { m: "singe", e: "🐒" },
    { m: "manège", e: "🎠" }, { m: "ange", e: "👼" }, { m: "éponge", e: "🧽" },
    { m: "roche[r]", e: "🪨" }, { m: "poule[t]", e: "🍗" }, { m: "boulange[r]", e: "🧑‍🍳" }, { m: "panie[r]", e: "🧺" },
    { m: "pompie[r]", e: "🧑‍🚒" }, { m: "cahie[r]", e: "📓" }, { m: "joue[t]", e: "🪀" }, { m: "robine[t]", e: "🚰" },
    { m: "soulie[r]", e: "👞" }, { m: "sanglie[r]", e: "🐗" }, { m: "cerisie[r]", e: "🌸" },
    { m: "montagne", e: "⛰️" }, { m: "araignée", e: "🕷️" }, { m: "cygne", e: "🦢" }, { m: "champignon", e: "🍄" },
    { m: "peigne", e: "🪮" }, { m: "baignoire", e: "🛁" }, { m: "vigne", e: "🍇" },
  ];

  /* Mots sans image (lecture à voix haute) */
  const MOTS_SANS_IMAGE = ["ami", "Léa", "Lili", "Rémi", "Nina", "Mila", "salé", "rare", "mari", "lila[s]",
    "Émilie", "ravi", "avenir", "sévère", "fini", "pâte", "pipe", "vite", "tapi[s]", "midi", "samedi",
    "Zoé", "Zélie", "bazar", "azur", "zu[t]", "propre", "brave", "libre", "triste", "gri[s]", "sabre", "Bruno",
    "crème", "sucre", "ogre", "tro[p]", "trè[s]", "prune", "Clara", "Flora", "Flavie", "Pablo", "plu[s]", "pli", "la table",
    // V3
    "copine", "carré", "Coralie", "Gaspar[d]", "Margo[t]", "figue", "chose", "Charle[s]", "riche", "Julie", "Jade",
    "joli", "déjà", "jupe", "pyjama", "Jule[s]", "nous", "vous", "tout", "rouge", "bonjour", "maman", "Simon", "pantalon", "dimanche",
    "lapin", "Sophie", "moi", "toi", "loin", "coin", "mais", "cela", "garçon", "Lucie",
    "magique", "ne[z]", "dîne[r]", "chante[r]", "joue[r]", "asse[z]", "ligne", "Agnès"];

  /* ---------- Phrases (niveau d'apparition calculé) ---------- */
  const PHRASES = [
    "Léa a ri.", "Lili a lu.", "Il a ri.", "Nina a lu.", "Il a une île.", "Nina a ri.",
    "Mamie a lu.", "Rémi a ri.", "Le lama a mal.", "Mila a une rame.", "Léa a mal.",
    "Léa est là.", "Mamie est là.", "Rémi est sur le mur.", "Le lama est sur l'île.",
    "Léa a ri et Rémi a lu.", "Elle a une rame.",
    "La fée a filé.", "Il a une fusée.", "La fumée est sur la forê[t].",
    "Léa a vu la lune.", "Rémi a un vélo.", "Elle a une valise.", "Il a vu une fée.", "Émilie va avec Léa.",
    "Papi a une pomme.", "Le puma a filé.", "Le bébé a une balle.", "Le bébé a un bobo.", "Léa a une robe.",
    "La tortue a une tomate.", "Papi a une moto.", "Le pirate a une épée.", "La tasse est là.",
    "Le dé est sur le sofa.", "Le bébé dor[t].", "Le malade a mal.", "Il a une salade.",
    "Zoé a vu un lézar[d].", "Le lézar[d] est sur le mur.", "Zélie a zéro.", "Zoé a une valise.", "Il a vu Zoé.",
    "Le tigre a vu le zèbre.", "Papi a un livre.", "Le pirate a un trésor.", "Léa a une robe propre.",
    "Rémi a une crêpe.", "La brebi[s] a filé.", "Le crabe est là.", "Mila a une frite.", "Le frère de Léa est drôle.",
    "Il y a du sucre.", "L'ogre a une cravate.", "Le lièvre est triste.",
    "Il a une plume.", "La plui[e] est sur la vitre.", "Papi a une clé.", "Léa a une flûte.", "Le crabe est sur le sable.",
    "Il a un pla[t] de frite[s].", "Le blé est là.", "Clara a une règle.", "Flora a vu la planète.",
    // V3 · Monde 5
    "Le coq est sur le mur.", "Rémi a un sac.", "Léa a une carotte.", "Le koala dor[t].", "Il y a un lac.",
    "Zoé a une piqûre.", "Le coli[s] est là.", "La cabane est sur l'arbre.", "Papi a un cactus.",
    "La guêpe a piqué Léa.", "Papi a une guitare.", "Mila a une bague.", "La vague est sur le sable.", "Gaspar[d] va à la gare.",
    "Le cha[t] dor[t] sur le sofa.", "La vache a mal.", "Léa a une chemise.", "La chèvre a vu la biche.",
    "Papi a une hache.", "Rémi a du chocola[t].", "Il a une pêche.", "Le cheval a filé.",
    "Julie a du ju[s].", "Jade a un pyjama.", "Le judo, c'est joli.", "Jule[s] a une jupe rose.",
    "Léa a vu le[s] chèvre[s].", "Papi a de[s] carotte[s].", "Rémi a lu me[s] livre[s].", "Le[s] vache[s] dorme[nt].",
    "Il a vu de[s] cha[ts].", "Mila a mis se[s] bague[s].", "Tu as lu te[s] livre[s] ?",
    // V3 · Monde 6
    "Le lou[p] a vu la poule.", "Le hibou dor[t] sur le mur.", "Il a une loupe.", "Le nounour[s] est sur le li[t].",
    "La mouche est sur la soupe.", "Nous avon[s] une poupée.", "Vous ave[z] un ours ?",
    "Le mouton a un ballon.", "Le cochon a vu le dragon.", "Il a un bonbon.", "Papi a un melon.", "Bonjour, mon ami !",
    "Le bébé a un biberon.", "Simon a pri[s] le savon.",
    "Maman a une tente.", "L'enfan[t] a un gan[t].", "Le mancho[t] a vu la lampe.", "Papi a un pantalon.",
    "Il a mal à la den[t].", "Le kangourou a une jambe en moin[s].", "Il y a du ven[t] dan[s] le jardin.",
    "Il[s] joue[nt] avec le ballon.", "Elle[s] chante[nt].", "Elle[s] on[t] une tente.", "Il[s] dorme[nt] dan[s] la cabane.",
    "Il[s] on[t] vu un lapin.", "Elle[s] lise[nt] un livre.",
    "Le lapin est dan[s] le jardin.", "Le lutin a vu le requin.", "Le lapin dor[t] sou[s] le sapin.",
    "Le matin, Léa a un câlin.", "Il a de[s] patin[s].",
    "Sophie a pri[s] une photo.", "L'éléphan[t] a vu le phoque.", "Papi a un téléphone.",
    // V3 · Monde 7
    "Le roi a une voiture.", "Le soir, Léa voi[t] le[s] étoile[s].", "Papi a une poire.", "Moi, j'ai un miroir.",
    "Le poisson est loin.", "Toi, tu as un mouchoir ?", "Le cha[t] dor[t] dan[s] un coin.",
    "Maman a du lai[t].", "La reine a une maison.", "Papi joue du piano.", "Il a une fraise.",
    "La radio est sur la chaise.", "Le violon est à moi.", "La baleine a vu l'aigle.",
    "Le garçon a une glace.", "La police est là.", "Le cirque est dan[s] la ville.", "Il a vu une limace.",
    "Lucie a une cerise.", "Le citron est sur la balance.",
    "La girafe mange une orange.", "Le singe a vu un nuage.", "Léa a mangé du fromage.", "Il y a de la neige.",
    "Le boulange[r] a un panie[r].", "Le sanglie[r] est sur le roche[r].", "Il a un ne[z] rouge.", "Papi a un cahie[r].",
    "Le pompie[r] a un joue[t].", "Vene[z] dîne[r] !",
    "L'araignée est sur la montagne.", "Le cygne est sur le lac.", "Il a un champignon.", "Papi a un peigne.",
    "La baignoire est pleine.", "Agnès a gagné !",
  ];

  /* Phrases à trou (le mot-outil manquant) : t = phrase avec ___, r = bonne réponse */
  const TROUS = [
    { t: "Rémi ___ sur le mur.", r: "est" },
    { t: "Mamie a lu ___ Léa a ri.", r: "et" },
    { t: "Le lama ___ sur l'île.", r: "est" },
    { t: "Léa ___ Rémi.", r: "et" },
    { t: "Mamie ___ là.", r: "est" },
    { t: "Nina ___ Mila.", r: "et" },
    { t: "Léa ___ une rame.", r: "a" },
    { t: "Le lama ___ mal.", r: "a" },
    { t: "La tasse ___ là.", r: "est" },
    { t: "Le dé ___ sur le sofa.", r: "est" },
    { t: "Émilie va ___ Léa.", r: "avec" },
    { t: "Papi ___ une moto.", r: "a" },
    { t: "Le lézar[d] ___ sur le mur.", r: "est" },
    { t: "Le lièvre ___ triste.", r: "est" },
    { t: "Zoé ___ une flûte.", r: "a" },
    { t: "Le crabe ___ sur le sable.", r: "est" },
    { t: "Papi a un livre ___ une plume.", r: "et" },
    { t: "Clara va ___ Flora.", r: "avec" },
    // V3
    { t: "Léa a vu ___ chèvre[s].", r: "les" },
    { t: "Papi a ___ carotte[s].", r: "des" },
    { t: "Rémi a lu ___ livre[s].", r: "mes" },
    { t: "Il a vu ___ cha[ts].", r: "les" },
    { t: "___ vache[s] dorme[nt].", r: "les" },
    { t: "Mila a ___ bague[s].", r: "des" },
    { t: "___ joue[nt] avec le ballon.", r: "ils" },
    { t: "Léa et Mila ? ___ chante[nt].", r: "elles" },
    { t: "Rémi et Papi ? ___ dorme[nt].", r: "ils" },
    { t: "___ on[t] une tente.", r: "elles" },
    { t: "Le roi ___ une voiture.", r: "a" },
    { t: "Le lapin ___ dan[s] le jardin.", r: "est" },
    { t: "La girafe ___ le singe.", r: "et" },
  ];

  /* ---------- Accessoires de Filou : une collection par monde ----------
     Une collection s'ouvre quand le premier niveau de son monde est ouvert (sous le plafond).
     zone : tete | yeux | cou | taille | dos | patte (un accessoire par zone ; dessins dans dessins.js) */
  const COLLECTIONS = [
    { monde: 1, nom: "Collection du jardin" },
    { monde: 2, nom: "Collection de la forêt" },
    { monde: 3, nom: "Collection de la plage" },
    { monde: 4, nom: "Collection de la montagne" },
    { monde: 5, nom: "Collection de la ferme" },
    { monde: 6, nom: "Collection du château" },
    { monde: 7, nom: "Collection de l'espace" },
  ];
  const ACCESSOIRES = [
    { id: "fleur",    nom: "La fleur",          prix: 6,  zone: "tete", collection: 1 },
    { id: "noeud",    nom: "Le nœud papillon",  prix: 10, zone: "cou",  collection: 1 },
    { id: "lunettes", nom: "Les lunettes",      prix: 15, zone: "yeux", collection: 1 },
    { id: "chapeau",  nom: "Le chapeau de fête", prix: 20, zone: "tete", collection: 1 },
    { id: "echarpe",  nom: "L'écharpe",         prix: 25, zone: "cou",  collection: 1 },
    { id: "couronne", nom: "La couronne",       prix: 35, zone: "tete", collection: 1 },
    { id: "cape",     nom: "La cape de super-chat", prix: 50, zone: "dos", collection: 1 },
    { id: "foulard",  nom: "Le foulard",        prix: 20, zone: "cou",  collection: 2 },
    { id: "lutin",    nom: "Le bonnet de lutin", prix: 25, zone: "tete", collection: 2 },
    { id: "sacados",  nom: "Le sac à dos",      prix: 30, zone: "dos",  collection: 2 },
    { id: "feuilles", nom: "La couronne de feuilles", prix: 35, zone: "tete", collection: 2 },
    { id: "lanterne", nom: "La lanterne",       prix: 40, zone: "patte", collection: 2 },
    { id: "loupe",    nom: "La loupe d'explorateur", prix: 45, zone: "patte", collection: 2 },
    { id: "soleil",   nom: "Les lunettes de soleil", prix: 25, zone: "yeux", collection: 3 },
    { id: "paille",   nom: "Le chapeau de paille", prix: 30, zone: "tete", collection: 3 },
    { id: "seau",     nom: "Le seau et la pelle", prix: 30, zone: "patte", collection: 3 },
    { id: "coquillages", nom: "Le collier de coquillages", prix: 35, zone: "cou", collection: 3 },
    { id: "bouee",    nom: "La bouée canard",   prix: 40, zone: "taille", collection: 3 },
    { id: "plongee",  nom: "Le masque de plongée", prix: 45, zone: "yeux", collection: 3 },
    { id: "grelot",   nom: "Le collier à grelot", prix: 30, zone: "cou", collection: 4 },
    { id: "pompon",   nom: "Le bonnet à pompon", prix: 35, zone: "tete", collection: 4 },
    { id: "oreilles", nom: "Le cache-oreilles", prix: 40, zone: "tete", collection: 4 },
    { id: "ski",      nom: "Le masque de ski",  prix: 45, zone: "yeux", collection: 4 },
    { id: "luge",     nom: "La luge",           prix: 60, zone: "patte", collection: 4 },
    { id: "bandana",  nom: "Le bandana",        prix: 30, zone: "cou",  collection: 5 },
    { id: "casquette", nom: "La casquette",     prix: 35, zone: "tete", collection: 5 },
    { id: "tournesol", nom: "Le tournesol",     prix: 35, zone: "tete", collection: 5 },
    { id: "clochette", nom: "La clochette de vache", prix: 40, zone: "cou", collection: 5 },
    { id: "oeufs",    nom: "Le panier d'œufs",  prix: 45, zone: "patte", collection: 5 },
    { id: "heaume",   nom: "Le casque de chevalier", prix: 45, zone: "tete", collection: 6 },
    { id: "hennin",   nom: "Le chapeau de princesse", prix: 45, zone: "tete", collection: 6 },
    { id: "epee",     nom: "L'épée en bois",    prix: 40, zone: "patte", collection: 6 },
    { id: "bouclier", nom: "Le bouclier",       prix: 50, zone: "dos",  collection: 6 },
    { id: "baguette", nom: "La baguette magique", prix: 60, zone: "patte", collection: 6 },
    { id: "astronaute", nom: "Le casque d'astronaute", prix: 70, zone: "tete", collection: 7 },
    { id: "antennes", nom: "Les antennes de martien", prix: 45, zone: "tete", collection: 7 },
    { id: "reacteur", nom: "Le réacteur", prix: 65, zone: "dos", collection: 7 },
    { id: "etoiles",  nom: "Le collier d'étoiles", prix: 45, zone: "cou", collection: 7 },
    { id: "planete",  nom: "La planète-ballon", prix: 55, zone: "patte", collection: 7 },
  ];

  /* ---------- La maison de Filou : une chambre à décorer ----------
     Chaque objet va dans un emplacement (un seul objet par emplacement). Les types à plusieurs
     emplacements (cadre, objet d'étagère, jouet) prennent le premier libre. Dessins dans dessins.js. */
  const RAYONS = [
    { id: "murs", nom: "Murs et sols", icone: "🎨" },
    { id: "meubles", nom: "Meubles", icone: "🛋️" },
    { id: "deco", nom: "Déco", icone: "🖼️" },
    { id: "jouets", nom: "Jouets", icone: "🧸" },
    { id: "filou", nom: "Pour Filou", icone: "🎩" },
  ];
  const TYPES_MAISON = {
    mur: { rayon: "murs", places: ["mur"] }, sol: { rayon: "murs", places: ["sol"] },
    vue: { rayon: "murs", places: ["vue"] }, rideaux: { rayon: "murs", places: ["rideaux"] },
    tapis: { rayon: "murs", places: ["tapis"] },
    lit: { rayon: "meubles", places: ["lit"] }, meuble: { rayon: "meubles", places: ["meuble"] },
    lampe: { rayon: "meubles", places: ["lampe"] }, aquarium: { rayon: "meubles", places: ["aquarium"] },
    cadre: { rayon: "deco", places: ["cadre1", "cadre2"] }, objet: { rayon: "deco", places: ["et1", "et2", "et3"] },
    plante: { rayon: "deco", places: ["plante"] }, plafond: { rayon: "deco", places: ["plafond"] },
    jouet: { rayon: "jouets", places: ["jouet1", "jouet2"] },
  };
  const MAISON = [
    // Murs, sols, fenêtre (prix 0 = déjà là au départ)
    { id: "mur_creme", nom: "Mur crème", type: "mur", prix: 0 },
    { id: "mur_pois", nom: "Mur rose à pois", type: "mur", prix: 15 },
    { id: "mur_rayures", nom: "Mur à rayures", type: "mur", prix: 20 },
    { id: "mur_etoiles", nom: "Mur étoilé", type: "mur", prix: 30 },
    { id: "mur_nuages", nom: "Mur des nuages", type: "mur", prix: 40 },
    { id: "mur_poissons", nom: "Mur des poissons", type: "mur", prix: 60 },
    { id: "mur_arcenciel", nom: "Mur arc-en-ciel", type: "mur", prix: 80 },
    { id: "mur_croquettes", nom: "Mur à croquettes", type: "mur", prix: 100 },
    { id: "sol_parquet", nom: "Parquet", type: "sol", prix: 0 },
    { id: "sol_bleu", nom: "Parquet bleu", type: "sol", prix: 20 },
    { id: "sol_damier", nom: "Carrelage damier", type: "sol", prix: 25 },
    { id: "sol_herbe", nom: "Moquette herbe", type: "sol", prix: 30 },
    { id: "sol_marelle", nom: "Sol marelle", type: "sol", prix: 45 },
    { id: "vue_jardin", nom: "Vue sur le jardin", type: "vue", prix: 0 },
    { id: "vue_mer", nom: "Vue sur la mer", type: "vue", prix: 40 },
    { id: "vue_nuit", nom: "Vue de nuit", type: "vue", prix: 50 },
    { id: "vue_montagne", nom: "Vue sur la montagne", type: "vue", prix: 60 },
    { id: "rid_rayes", nom: "Rideaux rayés", type: "rideaux", prix: 15 },
    { id: "rid_fleurs", nom: "Rideaux à fleurs", type: "rideaux", prix: 20 },
    { id: "rid_etoiles", nom: "Rideaux étoilés", type: "rideaux", prix: 30 },
    { id: "rid_theatre", nom: "Rideaux de théâtre", type: "rideaux", prix: 60 },
    { id: "tap_rond", nom: "Tapis rond", type: "tapis", prix: 12 },
    { id: "tap_arcenciel", nom: "Tapis arc-en-ciel", type: "tapis", prix: 35 },
    { id: "tap_etoile", nom: "Tapis étoile", type: "tapis", prix: 40 },
    { id: "tap_souris", nom: "Tapis souris", type: "tapis", prix: 50 },
    // Meubles
    { id: "lit_coussin", nom: "Coussin moelleux", type: "lit", prix: 20 },
    { id: "lit_panier", nom: "Panier en osier", type: "lit", prix: 35 },
    { id: "lit_hamac", nom: "Hamac", type: "lit", prix: 80 },
    { id: "lit_nuage", nom: "Lit nuage", type: "lit", prix: 120 },
    { id: "lit_baldaquin", nom: "Lit à baldaquin", type: "lit", prix: 160 },
    { id: "meu_coffre", nom: "Coffre à jouets", type: "meuble", prix: 45 },
    { id: "meu_fauteuil", nom: "Fauteuil", type: "meuble", prix: 70 },
    { id: "meu_arbre", nom: "Arbre à chat", type: "meuble", prix: 140 },
    { id: "meu_piano", nom: "Piano", type: "meuble", prix: 180 },
    { id: "meu_tipi", nom: "Tipi", type: "meuble", prix: 220 },
    { id: "meu_statue", nom: "Statue de Filou en or", type: "meuble", prix: 400 },
    { id: "lam_champi", nom: "Lampe champignon", type: "lampe", prix: 25 },
    { id: "lam_lampadaire", nom: "Lampadaire", type: "lampe", prix: 35 },
    { id: "lam_lune", nom: "Lampe lune", type: "lampe", prix: 45 },
    { id: "lam_lave", nom: "Lampe à bulles", type: "lampe", prix: 70 },
    { id: "aqu_bocal", nom: "Bocal à poisson", type: "aquarium", prix: 50 },
    { id: "aqu_grand", nom: "Grand aquarium", type: "aquarium", prix: 160 },
    // Déco
    { id: "cad_soleil", nom: "Dessin de soleil", type: "cadre", prix: 10 },
    { id: "cad_arcenciel", nom: "Tableau arc-en-ciel", type: "cadre", prix: 20 },
    { id: "cad_poisson", nom: "Tableau poisson", type: "cadre", prix: 25 },
    { id: "cad_portrait", nom: "Portrait de Filou", type: "cadre", prix: 40 },
    { id: "cad_horloge", nom: "Horloge chat", type: "cadre", prix: 45 },
    { id: "cad_carte", nom: "Carte au trésor", type: "cadre", prix: 55 },
    { id: "cad_diplome", nom: "Diplôme de lecture", type: "cadre", prix: 100 },
    { id: "obj_livres", nom: "Livres", type: "objet", prix: 10 },
    { id: "obj_pot", nom: "Pot de croquettes", type: "objet", prix: 15 },
    { id: "obj_reveil", nom: "Réveil", type: "objet", prix: 20 },
    { id: "obj_bonbons", nom: "Bocal à bonbons", type: "objet", prix: 25 },
    { id: "obj_globe", nom: "Globe", type: "objet", prix: 30 },
    { id: "obj_boule", nom: "Boule à neige", type: "objet", prix: 45 },
    { id: "obj_robot", nom: "Petit robot", type: "objet", prix: 50 },
    { id: "obj_trophee", nom: "Trophée", type: "objet", prix: 80 },
    { id: "pla_cactus", nom: "Cactus", type: "plante", prix: 15 },
    { id: "pla_verte", nom: "Plante verte", type: "plante", prix: 20 },
    { id: "pla_herbe", nom: "Herbe à chat", type: "plante", prix: 25 },
    { id: "pla_tournesol", nom: "Tournesol", type: "plante", prix: 30 },
    { id: "pla_bonsai", nom: "Bonsaï", type: "plante", prix: 60 },
    { id: "haut_fanions", nom: "Guirlande de fanions", type: "plafond", prix: 25 },
    { id: "haut_ballons", nom: "Ballons", type: "plafond", prix: 30 },
    { id: "haut_mobile", nom: "Mobile étoiles", type: "plafond", prix: 35 },
    { id: "haut_lumieres", nom: "Guirlande lumineuse", type: "plafond", prix: 50 },
    { id: "haut_lustre", nom: "Lustre", type: "plafond", prix: 90 },
    // Jouets
    { id: "jou_pelote", nom: "Pelote de laine", type: "jouet", prix: 10 },
    { id: "jou_balle", nom: "Balle à grelot", type: "jouet", prix: 12 },
    { id: "jou_ballon", nom: "Ballon", type: "jouet", prix: 15 },
    { id: "jou_canard", nom: "Canard", type: "jouet", prix: 20 },
    { id: "jou_souris", nom: "Souris mécanique", type: "jouet", prix: 25 },
    { id: "jou_toupie", nom: "Toupie", type: "jouet", prix: 30 },
    { id: "jou_train", nom: "Petit train", type: "jouet", prix: 45 },
  ];

  /* ---------- Phrases de Filou (remplaçables par sons/filou/<clé>.m4a ; variantes : <clé>1, <clé>2…) ---------- */
  /* Phrases de Filou. « {p} » : place possible du prénom (saisi dans l'espace parent, gardé dans le navigateur).
     Encouragements (bravo, bravoEssai, bravoSerie, finNiveau) : prénom environ une fois sur quatre, jamais deux
     fois de suite, et aucune formule répétée avant que 5 autres aient été dites (app.js, direCle). */
  const FILOU = {
    bonjour: ["Coucou{p} ! On joue ?", "Miaou-coucou ! Prête à lire ?", "Te revoilà ! Je t'attendais."],
    carte: "Choisis un niveau !",
    // Réussi du premier coup
    bravo: ["Bravo{p} !", "Super{p} !", "Génial !", "Trop fort{p} !", "Bien joué{p} !", "Miam, une croquette !",
      "Du premier coup{p} !", "Tu as l'œil{p} !", "Exactement !", "Oui, c'est ça{p} !", "Ronron… c'est parfait !",
      "Quelle championne !"],
    // Réussi au deuxième essai
    bravoEssai: ["Bien rattrapé{p} !", "Voilà, tu l'as trouvé{p} !", "Bravo, tu n'as rien lâché !",
      "Oui ! Le deuxième essai était le bon.", "Tu as bien cherché{p} !", "C'est ça ! Tu as bien réfléchi."],
    // Série de bonnes réponses du premier coup (toutes les 3)
    bravoSerie: ["Quelle série{p} !", "Tu enchaînes{p} ! Je ronronne de joie !", "Rien ne t'arrête{p} !",
      "Tu lis comme une grande{p} !", "Encore juste ! Et encore, et encore !", "Tout juste, à chaque fois{p} !"],
    reessaie: ["Presque ! On réessaie ?", "Regarde bien. Encore une fois ?"],
    solution: ["Regarde, c'était ça.", "Voilà la réponse. On continue !"],
    rienEntendu: "Je n'ai rien entendu… Lis-le moi à voix haute !",
    // Fin d'un niveau réussi
    finNiveau: ["Niveau réussi{p} ! Je danse !", "Youpi{p} ! Quel talent !", "Hourra ! Tu as fini le niveau !",
      "Niveau gagné{p} ! Regarde tes étoiles !", "Quelle lectrice{p} ! On fait la fête !", "Mission réussie ! Je suis fier de toi{p} !"],
    finRate: "On a bien travaillé ! On recommence pour gagner une étoile ?",
    gardien: "Tu as battu le gardien du monde ! C'est la fête !",
    bloque: "Ce niveau est encore fermé. Réussis le niveau d'avant !",
    plafond: "Ce son-là, ta maîtresse va bientôt te l'apprendre ! En attendant, rejoue un niveau ou décore ma maison.",
    pause: "On a beaucoup joué ! Une petite pause ?",
    plafondFin: "Bravo{p} ! Tu sais lire tous les sons vus en classe. Le prochain, ta maîtresse va te le montrer. En attendant, on décore ma maison ?",
    nouveauSon: "Un nouveau son est arrivé ! Viens vite le découvrir !",
    nouvelleCollection: "Une nouvelle collection dans ma maison !",
    maison: "Ma maison ! Touche un objet pour l'essayer.",
    pasAssez: "Il manque des croquettes. On joue encore un peu ?",
    merci: "Merci ! Je suis trop beau !",
    merciMaison: ["Merci ! J'adore !", "Ma maison est trop belle !", "Youpi ! C'est joli !"],
    defi: "Ne confonds pas ! Pose ta main sur ta gorge.",
    auRevoir: "Au revoir ! À bientôt !",
    consignes: {
      trouveLettre: "Écoute, et touche la bonne lettre.",
      jumelles: "Trouve la même lettre, écrite autrement.",
      trouveSyllabe: "Écoute, et touche la bonne syllabe.",
      fabrique: "Fabrique la syllabe !",
      lisTrouve: "Lis le mot dans ta tête, et trouve l'image.",
      disLe: "Lis-moi à voix haute !",
      dictee: "Écris le mot avec les lettres.",
      motManquant: "Quel mot manque ? Lis bien la phrase.",
      confusionEntends: "Écoute bien. Tu entends lequel ?",
      confusionComplete: "Qu'est-ce qui manque ?",
    },
  };

  return { MONDES, NIVEAUX, DEFIS, PRONONCE, PRONONCE_WINDOWS, INDICES, OUTILS, MOTS, MOTS_SANS_IMAGE, PHRASES, TROUS,
    COLLECTIONS, ACCESSOIRES, RAYONS, TYPES_MAISON, MAISON, FILOU };
})();

if (typeof module !== "undefined") module.exports = FILOU_DATA;
