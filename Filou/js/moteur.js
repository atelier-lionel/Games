/* Filou lit — moteur pédagogique (V3)
   - déchiffrabilité : un mot n'apparaît qu'à partir du niveau où toutes ses lettres (et ses groupes pr, bl…) sont connues ;
   - génération des exercices d'un niveau ;
   - jugement indulgent de la lecture à voix haute (clé phonétique simplifiée), suivi de la lecture en cours ;
   - calcul des étoiles. Aucune dépendance au navigateur : testable avec Node. */
"use strict";

var FILOU_MOTEUR = (function () {
  const D = (typeof FILOU_DATA !== "undefined") ? FILOU_DATA : require("./donnees.js");
  const N = D.NIVEAUX;
  const idx = id => N.findIndex(n => n.id === id);

  /* ---------- Lettres, groupes, graphèmes, et niveau où chacun devient connu ----------
     NIVEAU_LETTRE : une lettre (s, c, ç…) ; NIVEAU_GROUPE : consonne + r ou l (pr, bl…) ;
     NIVEAU_GRAPHEME (V3) : plusieurs lettres pour un son (ch, ou, on…) ou lecture selon la lettre qui suit
     (ce = c qui siffle devant e, i ; ge = g qui chante devant e, i ; er = e final suivi d'une muette r, z, t). */
  const NIVEAU_LETTRE = {}, NIVEAU_GROUPE = {}, NIVEAU_GRAPHEME = {};
  N.forEach((n, i) => n.g.forEach(g => {
    if (n.type === "groupe") NIVEAU_GROUPE[g] = i;
    else if (g.length === 1) NIVEAU_LETTRE[g] = i;
    else NIVEAU_GRAPHEME[g] = i;
  }));
  Object.assign(NIVEAU_LETTRE, { "î": idx("i"), "â": idx("a"), "à": idx("a"), "ô": idx("o"), "û": idx("u") });
  const niveauDe = g => NIVEAU_LETTRE[g] ?? NIVEAU_GRAPHEME[g] ?? NIVEAU_GROUPE[g];
  const VOYELLES = ["a", "i", "o", "u", "e", "é", "è"];
  const CONSONNES = N.filter(n => n.type === "consonne").map(n => n.g[0]);   // attaques simples (V3 : c, g, ch, j)
  const GROUPES = Object.keys(NIVEAU_GROUPE);
  const VOYELLES_SYLLABE = ["a", "i", "o", "u", "é"];   // voyelles sûres pour la voix du Mac
  const VOYELLES_COMPLEXES = ["ou", "on", "an", "in", "oi"];   // V3 : sons de voyelle utilisés dans les syllabes
  // Tuiles possibles en dictée (c et g aussi : crabe, tigre)
  const LETTRES_TUILES = new Set([...VOYELLES, "y", "ê", ...CONSONNES.filter(c => c.length === 1), "c", "g", "q", "k", "h", "j"]);
  const EST_VOYELLE = /[aeiouyéèêëâàîôû]/;
  const PAIRES = { f: "v", v: "f", p: "b", b: "p", t: "d", d: "t", c: "g", g: "c", ch: "j", j: "ch" };   // sons voisins
  const VOISINS_VOYELLE = { ou: "on", on: "an", an: "on", in: "an" };   // V3 : voyelles souvent confondues
  // « ill » se lit « il » dans ces mots seulement ; ailleurs (fille, bille) c'est la leçon ill (V4)
  const ILL_LU_IL = new Set(["ville", "mille", "village", "tranquille"]);

  function lettresConnues(L) {
    return new Set(Object.keys(NIVEAU_LETTRE).filter(l => NIVEAU_LETTRE[l] <= L));
  }
  const voyellesConnues = L => VOYELLES.filter(v => NIVEAU_LETTRE[v] <= L);
  const consonnesConnues = L => CONSONNES.filter(c => niveauDe(c) <= L);
  const groupesConnus = L => GROUPES.filter(g => NIVEAU_GROUPE[g] <= L);
  const voyellesSyllabe = L => [...VOYELLES_SYLLABE, ...VOYELLES_COMPLEXES].filter(v => niveauDe(v) <= L);

  /* ---------- Texte ---------- */
  const sansMuettes = t => t.replace(/\[[^\]]*\]/g, "");
  const brut = t => t.replace(/[\[\]]/g, "");
  const minus = t => t.toLocaleLowerCase("fr-FR");

  /* Consonne + r ou l suivie d'une voyelle (« bra », « ble ») : se lit d'un bloc, demande le niveau du groupe */
  function groupeEn(s, i) {
    const g = s.slice(i, i + 2);
    return NIVEAU_GROUPE[g] !== undefined && EST_VOYELLE.test(s[i + 2] || "") ? g : null;
  }
  /* n ou m en position j, qui fait un son nasal (on, an, in) : suivi d'une consonne (autre que n, m) ou en fin de mot */
  function nasal(s, j) {
    if (s[j] !== "n" && s[j] !== "m") return false;
    const x = s[j + 1];
    return x === undefined || /\s/.test(x) || (!EST_VOYELLE.test(x) && !"nmh".includes(x));
  }
  /* « e » en position i suivi de deux consonnes (ou d'une consonne finale) se lit è : sel, terre… sauf devant un groupe
     (re-pli, se-cret), devant un son nasal (en, em : dent) ou devant ch, ph, gn, qu suivi d'une voyelle (re-quin).
     Renvoie null (e normal), "è2" (consonne doublée : belle, terre, leçon p. 73) ou "è1" (mer, veste, leçon p. 72). */
  function eLuE(s, i) {
    if (s[i] !== "e") return null;
    const a = s[i + 1], b = s[i + 2];
    if (!a || /\s/.test(a) || EST_VOYELLE.test(a)) return null;
    if (nasal(s, i + 1)) return null;
    if (["ch", "ph", "gn", "qu"].includes(a + b) && EST_VOYELLE.test(s[i + 3] || "")) return null;
    if (b === undefined || /\s/.test(b)) return "è1";
    if (EST_VOYELLE.test(b)) return null;
    if (groupeEn(s, i + 1)) return null;
    return a === b ? "è2" : "è1";
  }

  /* Découpe un mot en graphèmes (V3). Chaque morceau : g = graphème (« ch », « ou », « br », « ce »…),
     niveau où il est appris, debut / fin = position dans le mot écrit (crochets compris), ou raison = pas encore appris.
     Les lettres muettes (entre crochets) ne sont pas découpées. */
  const AVANT_DOUX = /[eiyéèêë]/;
  function decouper(mot) {
    let s = "", muette = false; const pos = [];
    for (let k = 0; k < mot.length; k++) {
      const c = mot[k];
      if (c === "[") { muette = true; continue; }
      if (c === "]") { muette = false; continue; }
      if (!muette) { s += minus(c); pos.push(k); }
    }
    const res = [];
    // niveau inconnu (graphème d'aucune leçon) : refusé
    const prend = (i, n, g, niveau, raison) => res.push({ g, niveau: niveau ?? Infinity, raison: raison || (niveau === undefined ? g : undefined), debut: pos[i], fin: pos[i + n - 1] + 1 });
    for (let i = 0; i < s.length;) {
      const c = s[i], deux = s.slice(i, i + 2), apres = s[i + 1] || "";
      let n = 1;
      const grp = groupeEn(s, i);
      if (grp) { n = 2; prend(i, n, grp, NIVEAU_GROUPE[grp]); }
      else if (["ch", "ph", "gn", "qu"].includes(deux)) { n = 2; prend(i, n, deux, NIVEAU_GRAPHEME[deux]); }
      else if (deux === "gu" && AVANT_DOUX.test(s[i + 2] || "")) { n = 2; prend(i, n, "gu", NIVEAU_GRAPHEME.gu); }
      else if (c === "c" || c === "g") { const g = AVANT_DOUX.test(apres) ? c + "e" : c; prend(i, n, g, niveauDe(g)); }
      // V4 : ti qui se lit si (potion, natation), sauf après s ou x (question)
      else if (deux === "ti" && s.slice(i + 2, i + 4) === "on" && !"sx".includes(s[i - 1] || "")) { n = 2; prend(i, n, "ti", niveauDe("ti")); }
      // V4 : ail eil euil ouil, en fin de mot ou suivis d'un second l (soleil, abeille, feuille, grenouille)
      else if (["ai", "ei"].includes(deux) && s[i + 2] === "l" && (s[i + 3] === "l" || !s[i + 3])) { n = s[i + 3] === "l" ? 4 : 3; prend(i, n, deux + "l", niveauDe(deux + "l")); }
      else if (["euil", "ouil"].includes(s.slice(i, i + 4)) && (s[i + 4] === "l" || !s[i + 4])) { n = s[i + 4] === "l" ? 5 : 4; const g = s.slice(i, i + 4); prend(i, n, g, niveauDe(g)); }
      else if (s.slice(i, i + 3) === "eau") { n = 3; prend(i, n, "eau", niveauDe("eau")); }
      else if (deux === "au" || deux === "eu") { n = 2; prend(i, n, deux, niveauDe(deux)); }
      else if (c === "œ") { if (apres === "u") { n = 2; prend(i, n, "œu", niveauDe("œu")); } else prend(i, n, "œ", Infinity, "œ"); }
      // V4 : y entre deux voyelles compte pour deux i (crayon, voyage, tuyau)
      else if (["ay", "ey", "oy", "uy"].includes(deux)) {
        n = 2;
        if (EST_VOYELLE.test(s[i + 2] || "")) prend(i, n, deux, niveauDe(deux));
        else prend(i, n, deux, Infinity, "y après une voyelle");
      }
      else if (deux === "oi") {
        if (nasal(s, i + 2)) { n = 3; prend(i, n, "oin", NIVEAU_GRAPHEME.oin); }
        else { n = 2; prend(i, n, "oi", NIVEAU_GRAPHEME.oi); }
      }
      else if (deux === "ou") { n = 2; prend(i, n, "ou", NIVEAU_GRAPHEME.ou); }
      else if (deux === "ai" || deux === "ei") {
        if (nasal(s, i + 2)) { n = 3; prend(i, n, deux + "n", niveauDe(deux + "n")); }
        else { n = 2; prend(i, n, deux, NIVEAU_GRAPHEME[deux]); }
      }
      else if (c === "i" && /[aeo]/.test(apres) && (s.slice(i + 1, i + 3) === "eu" || nasal(s, i + 2))) {
        n = 3; const g = s.slice(i, i + 3).replace(/m$/, "n"); prend(i, n, g, niveauDe(g));
      }
      // V4 : ill après une consonne (fille, bille) ; « ville », « mille »… se lisent il (ILL_LU_IL)
      else if (c === "i" && s.slice(i + 1, i + 3) === "ll" && !ILL_LU_IL.has(s)) { n = 3; prend(i, n, "ill", niveauDe("ill")); }
      else if (deux === "ia" || deux === "io") { n = 2; prend(i, n, deux, NIVEAU_GRAPHEME[deux]); }
      else if ("aeoiuy".includes(c) && nasal(s, i + 1)) {
        n = 2;
        const g = { a: "an", e: "en", o: "on", i: "in" }[c];
        if (!g) prend(i, n, deux, Infinity, "un");
        else { const gm = s[i + 1] === "m" ? c + "m" : g; prend(i, n, gm, NIVEAU_GRAPHEME[gm]); }
      }
      else if (c === "e" && i === s.length - 1 && /^\[(r|z|t|rs|ts)\]/.test(minus(mot.slice(pos[i] + 1)))) prend(i, n, "er", NIVEAU_GRAPHEME.er);
      // V4 : e qui se lit è (mer, belle) ; le morceau va jusqu'à la consonne (doublée) qui suit : « el », « ell »
      else if (eLuE(s, i)) {
        const g = eLuE(s, i); n = g === "è2" ? 3 : 2;
        const lettre = niveauDe(s[i + 1]);   // la consonne prise avec le e doit être connue (x, w : leçon x)
        prend(i, n, g, lettre === undefined || niveauDe(g) === undefined ? undefined : Math.max(niveauDe(g), lettre));
      }
      else if (c in NIVEAU_LETTRE) prend(i, n, c, NIVEAU_LETTRE[c]);
      else prend(i, n, c, Infinity, "lettre " + c);
      i += n;
    }
    return res;
  }

  /* Analyse d'un mot (sans ponctuation) : niveau minimal requis, ou Infinity + raisons */
  function niveauMot(mot) {
    const outil = D.OUTILS[minus(brut(mot))];
    if (outil !== undefined) return { niveau: idx(outil), raisons: [] };
    const morceaux = decouper(mot);
    const raisons = morceaux.filter(m => m.raison).map(m => m.raison);
    let niveau = -1;
    for (const m of morceaux) if (!m.raison) niveau = Math.max(niveau, m.niveau);
    return { niveau: raisons.length ? Infinity : niveau, raisons };
  }

  /* Analyse d'une phrase : découpe en mots (apostrophes et espaces) */
  function motsDe(phrase) {
    return phrase.replace(/[.,!?;:«»]/g, " ").split(/[\s']+/).filter(Boolean);
  }
  function niveauTexte(texte) {
    let niveau = -1; const raisons = [];
    for (const m of motsDe(texte)) {
      const r = niveauMot(m);
      niveau = Math.max(niveau, r.niveau);
      r.raisons.forEach(x => raisons.push(m + " : " + x));
    }
    return { niveau, raisons };
  }
  /* Le texte contient-il un des graphèmes (ou mots-outils) travaillés ? */
  // V4 : les leçons « texte » (sp st sc) ne créent pas de graphème : on cherche les lettres dans le mot écrit
  const TEXTE = new Set(N.filter(n => n.texte).flatMap(n => n.g));
  const contient = (texte, graphemes) => motsDe(texte).some(m =>
    graphemes.includes(minus(brut(m))) || decouper(m).some(x => graphemes.includes(x.g))
    || (!(minus(brut(m)) in D.OUTILS) && graphemes.some(g => TEXTE.has(g) && minus(sansMuettes(m)).includes(g))));

  /* ---------- Banque de contenu indexée ---------- */
  const MOTS = D.MOTS.map(o => ({ ...o, niveau: niveauMot(o.m).niveau }));
  const MOTS_VOIX = [...MOTS.map(o => ({ t: o.m, e: o.e })), ...D.MOTS_SANS_IMAGE.map(m => ({ t: m, e: "" }))]
    .map(o => ({ ...o, niveau: niveauTexte(o.t).niveau }));
  const PHRASES = D.PHRASES.map(p => ({ t: p, niveau: niveauTexte(p).niveau }));
  const TROUS = D.TROUS.map(o => ({ ...o, niveau: Math.max(niveauTexte(o.t.replace("___", "")).niveau, niveauMot(o.r).niveau) }));
  const DICTEE = MOTS.filter(o => !/\[/.test(o.m) && [...minus(o.m)].every(c => LETTRES_TUILES.has(c)) && o.m.length <= 6);

  /* ---------- Hasard (graine possible pour les tests) ---------- */
  let alea = Math.random;
  function graine(n) { let s = n >>> 0; alea = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  const hasard = () => alea();
  const pioche = arr => arr[Math.floor(hasard() * arr.length)];
  function melange(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(hasard() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function autres(pool, exclure, n) { return melange(pool.filter(x => !exclure.includes(x))).slice(0, n); }

  /* Choisit un élément d'une liste, de préférence parmi ceux qui contiennent les graphèmes du niveau */
  function choisir(liste, focus, deja, cle) {
    const libres = liste.filter(o => !deja.has(cle(o)));
    const base = libres.length ? libres : liste;
    if (!base.length) return null;
    const cibles = focus.length ? base.filter(o => contient(cle(o), focus)) : [];
    const o = (cibles.length && hasard() < 0.85) ? pioche(cibles) : pioche(base);
    deja.add(cle(o));
    return o;
  }

  /* ---------- Fabrique d'exercices ---------- */
  const NOM_VOYELLE = { a: "a", i: "i", o: "o", u: "u", e: "eu", é: "é", è: "è", y: "i", ê: "è" };

  function exTrouveLettre(L, focus) {
    const kv = voyellesConnues(L);
    const fv = focus.filter(v => VOYELLES.includes(v));
    const cible = focus.length && hasard() < 0.75 ? pioche(fv.length ? fv : kv) : pioche(kv);
    const pool = kv.length >= 3 ? kv : VOYELLES;
    return { jeu: "trouveLettre", cible, dire: NOM_VOYELLE[cible], options: melange([cible, ...autres(pool, [cible], 2)]) };
  }
  function exJumelles(L, focus) {
    const connues = [...voyellesConnues(L), ...consonnesConnues(L)];
    const simples = focus.filter(g => g.length === 1 && g !== "y" && g !== "ê");
    const cible = simples.length && hasard() < 0.75 ? pioche(simples) : pioche(connues);
    const pool = connues.length >= 3 ? connues : [...VOYELLES, ...CONSONNES];
    const forme = hasard() < 0.5 ? "cursive" : "majuscule";
    return { jeu: "jumelles", cible, forme, options: melange([cible, ...autres(pool, [cible], 2)]) };
  }

  /* ---------- Syllabes ----------
     Une syllabe = une attaque (consonne « v », « ch », ou groupe « vr ») + une voyelle (« a », « ou »…).
     Les voyelles complexes (ou, on, an, in, oi) ne s'accrochent qu'aux consonnes simples, pas aux groupes. */
  /* Toutes les syllabes que le jeu peut dire seules (Trouve la syllabe, Fabrique, défi), y compris celles que
     la fabrique permet d'assembler par erreur (« tla », « ci » avant la leçon ce-ci) :
     chacune doit avoir sa prononciation dans PRONONCE (vérifié par tests/test_moteur.js). */
  function toutesSyllabes() {
    const premieres = [...new Set(GROUPES.map(g => g[0]))];
    const accroches = premieres.flatMap(c => ["r", "l"].map(x => c + x));
    return [...CONSONNES.flatMap(u => [...VOYELLES_SYLLABE, ...VOYELLES_COMPLEXES].map(v => u + v)),
      ...accroches.flatMap(u => VOYELLES_SYLLABE.map(v => u + v))];
  }
  // Jamais demandées : « con » (mot grossier), « cin », « gin » (c et g doux devant in, lecture incertaine)
  const CIBLES_EXCLUES = new Set(["con", "cin", "gin"]);
  /* Son d'une syllabe, pour ne jamais proposer deux homophones (« si » et « ci ») */
  const son = s => s.replace(/c(?=[iéyè])/g, "s").replace(/g(?=[iéyè])/g, "j");
  /* Syllabes que l'enfant peut lire au niveau L : { s, u (attaque), v (voyelle) } */
  const cacheSyl = {};
  function syllabesConnues(L) {
    if (cacheSyl[L]) return cacheSyl[L];
    const res = [];
    for (const u of consonnesConnues(L)) for (const v of voyellesSyllabe(L)) {
      const s = u + v;
      if (!CIBLES_EXCLUES.has(s) && niveauMot(s).niveau <= L) res.push({ s, u, v });
    }
    for (const u of groupesConnus(L)) for (const v of VOYELLES_SYLLABE) if (NIVEAU_LETTRE[v] <= L) res.push({ s: u + v, u, v });
    return (cacheSyl[L] = res);
  }
  const estGroupe = u => GROUPES.includes(u);
  /* Choisit une syllabe, de préférence (proba) une qui contient un graphème du niveau :
     on tire d'abord l'attaque, puis la voyelle, pour que chaque consonne ait sa chance */
  function choisirSyllabe(L, focus, proba = 0.8) {
    const toutes = syllabesConnues(L); if (!toutes.length) return null;
    const f = focus.length ? toutes.filter(x => contient(x.s, focus)) : [];
    let base = f.length && hasard() < proba ? f : toutes.filter(x => !estGroupe(x.u));
    if (!base.length) base = toutes;
    const u = pioche([...new Set(base.map(x => x.u))]);
    return pioche(base.filter(x => x.u === u));
  }
  const piocheS = arr => arr.length ? pioche(arr).s : null;
  function exTrouveSyllabe(L, focus) {
    const x = choisirSyllabe(L, focus); if (!x) return null;
    const { s: cible, u, v } = x;
    const toutes = syllabesConnues(L);
    const opts = [cible];
    const ajoute = s => { if (s && toutes.some(y => y.s === s) && !opts.some(o => son(o) === son(s))) opts.push(s); };
    if (estGroupe(u)) {
      // Groupe : le leurre clé est la même syllabe sans la lettre accrochée (« ba » pour « bra »)
      ajoute(u[0] + v);
      ajoute(piocheS(toutes.filter(y => estGroupe(y.u) && y.u !== u && y.v === v)));
      ajoute(piocheS(toutes.filter(y => y.u === u && y.s !== cible)));
    } else {
      const voisin = PAIRES[u];
      if (voisin && hasard() < 0.5) ajoute(voisin + v);   // f/v, p/b, t/d, c/g, ch/j
      const vv = VOISINS_VOYELLE[v];
      if (vv && hasard() < 0.5) ajoute(u + vv);            // ou/on, on/an, in/an
      ajoute(piocheS(toutes.filter(y => y.u === u && y.s !== cible)));
      ajoute(piocheS(toutes.filter(y => y.v === v && y.u !== u && !estGroupe(y.u))));
    }
    for (let k = 0; opts.length < 3 && k < 50; k++) ajoute(pioche(toutes).s);
    return { jeu: "trouveSyllabe", cible, dire: cible, options: melange(opts.slice(0, 3)) };
  }
  /* Fabrique : une case par morceau (consonne + voyelle, ou consonne + r/l + voyelle) */
  function exFabrique(L, focus) {
    const x = choisirSyllabe(L, focus); if (!x) return null;
    const { s: cible, u, v } = x;
    if (estGroupe(u)) {
      const voyelles = VOYELLES_SYLLABE.filter(y => NIVEAU_LETTRE[y] <= L);
      const premieres = [...new Set(groupesConnus(L).filter(g => g[1] === u[1]).map(g => g[0]))];
      const liees = ["r", "l"].filter(y => groupesConnus(L).some(g => g[1] === y));
      return { jeu: "fabrique", cible, dire: cible, morceaux: [u[0], u[1], v], rangees: [
        { nom: "Les consonnes", tuiles: melange([u[0], ...autres(premieres, [u[0]], 3)]) },
        { nom: "Les lettres qui s'accrochent", tuiles: liees },
        { nom: "Les voyelles", tuiles: voyelles, voyelle: true }] };
    }
    const kc = consonnesConnues(L);
    const consonnes = melange([u, ...autres(kc.length > 1 ? kc : CONSONNES.slice(0, 4), [u], 3)]);
    // 5 voyelles au plus (toutes tant qu'il n'y en a que 5), dans l'ordre habituel
    const vs = voyellesSyllabe(L);
    const garde = vs.length <= 5 ? vs : [v, ...autres(vs, [v], 4)];
    const voyelles = vs.filter(y => garde.includes(y));
    return { jeu: "fabrique", cible, dire: cible, morceaux: [u, v], rangees: [
      { nom: "Les consonnes", tuiles: consonnes }, { nom: "Les voyelles", tuiles: voyelles, voyelle: true }] };
  }
  function exLisTrouve(L, focus, deja) {
    const dispo = MOTS.filter(o => o.niveau <= L); if (!dispo.length) return null;
    const o = choisir(dispo, focus, deja, x => x.m); if (!o) return null;
    const leurres = autres(MOTS.filter(x => x.e !== o.e && x.niveau <= Math.max(L, idx("d"))), [], 2);
    return { jeu: "lisTrouve", mot: o.m, cible: o.e, options: melange([o.e, ...leurres.map(x => x.e)]) };
  }
  function exDisLe(L, focus, deja, phrase) {
    const mots = MOTS_VOIX.filter(o => o.niveau <= L);
    const phrases = PHRASES.filter(o => o.niveau <= L);
    const prendPhrase = phrase !== undefined ? phrase : (phrases.length && hasard() < 0.4);
    if (prendPhrase && phrases.length) {
      const p = choisir(phrases, focus, deja, x => x.t);
      return { jeu: "disLe", texte: p.t, phrase: true, image: "" };
    }
    if (!mots.length) return null;
    const avecImage = mots.filter(o => o.e);
    const o = choisir(avecImage.length && hasard() < 0.8 ? avecImage : mots, focus, deja, x => x.t);
    return { jeu: "disLe", texte: o.t, phrase: false, image: o.e };
  }
  function exDictee(L, focus, deja) {
    const dispo = DICTEE.filter(o => o.niveau <= L); if (!dispo.length) return null;
    const o = choisir(dispo, focus, deja, x => "d:" + x.m); if (!o) return null;
    const lettres = [...minus(o.m)];
    const connues = [...lettresConnues(L)].filter(l => LETTRES_TUILES.has(l));
    const tuiles = melange([...lettres, ...autres(connues, lettres, 2)]);
    return { jeu: "dictee", mot: o.m, image: o.e, lettres, tuiles };
  }
  /* Mots-outils proposés dans « Le mot qui manque ». Deux mots d'une même famille ne sont jamais proposés
     ensemble (« ___ chats » : les et des iraient tous les deux) */
  const OUTILS_TROU = ["et", "est", "a", "sur", "il", "avec", "les", "des", "mes", "ils", "elles"];
  const FAMILLES_TROU = [["les", "des", "mes", "tes", "ses"], ["il", "ils", "elle", "elles"]];
  const memeFamille = (a, b) => FAMILLES_TROU.some(f => f.includes(a) && f.includes(b));
  function exMotManquant(L, focus, deja) {
    const dispo = TROUS.filter(o => o.niveau <= L); if (!dispo.length) return null;
    const libres = dispo.filter(o => focus.includes(o.r) && !deja.has(o.t));
    const o = libres.length && hasard() < 0.85 ? pioche(libres) : choisir(dispo, [], deja, x => x.t); if (!o) return null;
    deja.add(o.t);
    const outils = OUTILS_TROU.filter(m => niveauMot(m).niveau <= L && !memeFamille(m, o.r));
    return { jeu: "motManquant", phrase: o.t, cible: o.r, options: melange([o.r, ...autres(outils, [o.r], 2)]) };
  }

  /* ---------- « Ne confonds pas » (défis f/v, ch/j, on/an…) ----------
     entends : Filou dit une syllabe ou un mot, l'enfant touche le son entendu ;
     complete : un mot illustré avec un son en moins, l'enfant le choisit. */
  /* Le seul graphème de la paire dans un mot (hors muettes), sinon null : { g, debut, fin }.
     Dans un groupe (« fr »), la consonne compte seule (frite pour f/v). */
  function positionPaire(m, paire) {
    const t = [];
    for (const x of decouper(m)) {
      if (paire.includes(x.g)) t.push(x);
      else if (estGroupe(x.g) && paire.includes(x.g[0])) t.push({ g: x.g[0], debut: x.debut, fin: x.debut + 1 });
      else if (estGroupe(x.g) && paire.includes(x.g[1])) return null;   // « br » pour d/b : on ne coupe pas le groupe
    }
    return t.length === 1 ? t[0] : null;
  }
  /* V4 : inversions (ra / ar). La suite de lettres, lettre par lettre (pas dans un groupe ni un graphème),
     présente une seule fois dans le mot, et pas l'autre sens : { g, debut, fin } ou null */
  function positionSuite(m, paire) {
    const ms = decouper(m), t = [];
    for (let k = 0; k + 1 < ms.length; k++) {
      const s2 = ms[k].g + ms[k + 1].g;
      if (ms[k].g.length === 1 && ms[k + 1].g.length === 1 && paire.includes(s2)) t.push({ g: s2, debut: ms[k].debut, fin: ms[k + 1].fin });
    }
    return t.length === 1 ? t[0] : null;
  }
  /* Syllabes simples (sans groupe) qui contiennent a, sans les autres sons de la paire (2 ou 3 sons) */
  // (par les graphèmes : « ci » ne contient pas le c dur du défi c/g)
  const sylPaire = (L, a, paire) => syllabesConnues(L).filter(x => {
    if (estGroupe(x.u)) return false;
    const gs = decouper(x.s).map(t => t.g);
    return gs.includes(a) && !paire.some(b => b !== a && gs.includes(b));
  });
  /* pos : positionPaire (sons) ou positionSuite (inversions, sans syllabe dite seule) */
  function exConfusionEntends(L, paire, deja, pos = positionPaire) {
    const mots = MOTS.filter(o => o.niveau <= L && pos(o.m, paire) && !deja.has("ce:" + o.m));
    if (pos === positionPaire && (!mots.length || hasard() < 0.4)) {
      const cible = pioche(paire);
      const syl = piocheS(sylPaire(L, cible, paire));
      if (syl) return { jeu: "confusion", mode: "entends", paire, cible, dire: syl, syllabe: true, options: paire.slice() };
    }
    if (!mots.length) return null;
    const o = pioche(mots); deja.add("ce:" + o.m);
    return { jeu: "confusion", mode: "entends", paire, cible: pos(o.m, paire).g, dire: brut(o.m), image: o.e, options: paire.slice() };
  }
  function exConfusionComplete(L, paire, deja, pos = positionPaire) {
    const mots = MOTS.filter(o => o.niveau <= L && pos(o.m, paire));
    if (!mots.length) return null;
    const libres = mots.filter(o => !deja.has("cc:" + o.m));
    // autant de l'un que de l'autre : on choisit d'abord le son
    const g = pioche(paire);
    const pool = (libres.length ? libres : mots);
    const avec = pool.filter(o => pos(o.m, paire).g === g);
    const o = pioche(avec.length ? avec : pool); deja.add("cc:" + o.m);
    const t = pos(o.m, paire);
    return { jeu: "confusion", mode: "complete", paire, cible: t.g, mot: o.m, trou: t.debut, long: t.fin - t.debut, image: o.e, options: paire.slice() };
  }
  /* Trouve la syllabe, avec la syllabe jumelle de chaque autre son (« fo » et « vo » ; « pa », « ta », « ca ») parmi les choix */
  function exDefiSyllabe(L, paire) {
    const toutes = syllabesConnues(L).filter(x => !estGroupe(x.u));
    for (let k = 0; k < 30; k++) {
      const a = pioche(paire);
      const pool = sylPaire(L, a, paire); if (!pool.length) continue;
      const x = pioche(pool);
      const jumelles = paire.filter(b => b !== a).map(b => x.u === a ? b + x.v : x.u + b);
      if (!jumelles.every((j, n) => sylPaire(L, paire.filter(b => b !== a)[n], paire).some(y => y.s === j))) continue;
      const opts = [x.s, ...jumelles];
      if (opts.length < 3) {
        const reste = toutes.filter(y => !opts.some(o => son(o) === son(y.s)));
        if (!reste.length) continue;
        opts.push(pioche(reste).s);
      }
      return { jeu: "trouveSyllabe", cible: x.s, dire: x.s, options: melange(opts) };
    }
    return null;
  }

  const FABRIQUES = {
    trouveLettre: exTrouveLettre, jumelles: exJumelles, trouveSyllabe: exTrouveSyllabe, fabrique: exFabrique,
    lisTrouve: exLisTrouve, disLe: exDisLe, dictee: exDictee, motManquant: exMotManquant,
  };

  /* Recette de chaque type de niveau (dans l'ordre de préférence ; repli si impossible) */
  function recette(niv) {
    switch (niv.type) {
      case "voyelle": return ["trouveLettre", "jumelles", "trouveLettre", "jumelles", "trouveLettre", "jumelles", "trouveLettre", "trouveLettre"];
      case "consonne": return ["jumelles", "trouveSyllabe", "fabrique", "lisTrouve", "trouveSyllabe", "disLe", "fabrique", "dictee"];
      case "groupe": return ["trouveSyllabe", "fabrique", "lisTrouve", "trouveSyllabe", "disLe", "fabrique", "dictee", "disLe:phrase"];
      case "son": return niv.syllabes === false
        ? ["lisTrouve", "disLe", "dictee", "lisTrouve", "disLe:phrase", "lisTrouve", "disLe", "dictee"]
        : ["trouveSyllabe", "lisTrouve", "fabrique", "disLe", "trouveSyllabe", "dictee", "lisTrouve", "disLe:phrase"];
      case "outil": return ["motManquant", "disLe:phrase", "lisTrouve", "motManquant", "trouveSyllabe", "disLe:phrase", "motManquant", "dictee"];
      case "revision":
        if (niv.monde === 1) return ["trouveLettre", "jumelles", "trouveLettre", "jumelles", "trouveLettre", "jumelles", "trouveLettre", "jumelles", "trouveLettre", "jumelles"];
        return ["trouveSyllabe", "lisTrouve", "fabrique", "disLe", "dictee", "motManquant", "lisTrouve", "disLe:phrase", "trouveSyllabe", "dictee"];
    }
    return [];
  }
  const REPLIS = ["trouveSyllabe", "fabrique", "jumelles", "trouveLettre"];

  /* Graphèmes travaillés : ceux de la leçon, ou ceux du monde pour une révision */
  function focusDe(L) {
    const niv = N[L];
    if (niv.type === "outil") return niv.outils.slice();
    if (niv.type !== "revision") return niv.g.slice();
    return N.filter((n, i) => n.monde === niv.monde && i < L).flatMap(n => n.g);
  }

  /* options : { voix: bool } — sans voix, « Dis-le » devient « Lis et trouve » */
  function genererNiveau(L, options = {}) {
    const niv = N[L];
    const deja = new Set();
    let focusBase = focusDe(L);
    const exos = [];
    for (let etape of recette(niv)) {
      let phrase;
      if (etape === "disLe:phrase") { etape = "disLe"; phrase = true; }
      if (etape === "disLe" && options.voix === false) etape = "lisTrouve";
      // Révision : chaque exercice travaille un graphème du monde tiré au hasard
      const focus = niv.type === "revision" && focusBase.length ? [pioche(focusBase.filter(g => g !== "y" && g !== "ê"))] : focusBase;
      let ex = FABRIQUES[etape](L, focus, deja, phrase);
      for (let k = 0; !ex && k < REPLIS.length; k++) ex = FABRIQUES[REPLIS[k]](L, focus, deja);
      if (ex) exos.push(ex);
    }
    return espacer(exos);
  }
  /* Défi « Ne confonds pas » : L = niveau atteint par l'enfant (le contenu ne le dépasse jamais) */
  function genererDefi(defi, L) {
    const deja = new Set(), exos = [];
    const etapes = ["entends", "complete", "syllabe", "entends", "complete", "entends", "syllabe", "complete"];
    if (defi.inversions) {
      // V4 : chaque exercice tire une paire (ra / ar, or / ro…) qui a des mots pour ses deux sens
      const paires = defi.inversions.filter(p => p.every(x => MOTS.some(o => o.niveau <= L && positionSuite(o.m, p) && positionSuite(o.m, p).g === x)));
      for (let k = 0; k < 40 && exos.length < 8 && paires.length; k++) {
        const p = pioche(paires);
        const ex = k % 2 ? exConfusionComplete(L, p, deja, positionSuite) : exConfusionEntends(L, p, deja, positionSuite);
        if (ex) { ex.aide = defi.aide; exos.push(ex); }
      }
      return espacer(exos);
    }
    const p = defi.paire;
    for (const e of etapes) {
      let ex = null;
      if (e === "entends") ex = exConfusionEntends(L, p, deja);
      else if (e === "complete") ex = exConfusionComplete(L, p, deja);
      else ex = exDefiSyllabe(L, p);
      if (!ex) ex = exConfusionEntends(L, p, deja) || exDefiSyllabe(L, p);
      if (!ex) continue;
      if (ex.jeu === "confusion") ex.aide = defi.aide;
      exos.push(ex);
    }
    return espacer(exos);
  }
  /* Évite deux exercices du même jeu à la suite quand c'est possible */
  function espacer(exos) {
    const res = []; const reste = exos.slice();
    const sorte = e => e.jeu + (e.mode || "");
    while (reste.length) {
      const prec = res.length ? sorte(res[res.length - 1]) : null;
      let i = reste.findIndex(e => sorte(e) !== prec);
      if (i < 0) i = 0;
      res.push(reste.splice(i, 1)[0]);
    }
    return res;
  }

  /* ---------- Jugement de la lecture à voix haute ---------- */
  function cle(t) {
    let s = minus(t).normalize("NFD").replace(/[̀-ͯ]/g, "");
    s = s.replace(/[^a-z' ]/g, " ").replace(/'/g, " ");
    s = s.replace(/ph/g, "f").replace(/qu/g, "k").replace(/c(?=[aou])/g, "k").replace(/h/g, "")
         .replace(/eau|au/g, "o").replace(/ai|ei/g, "e").replace(/y/g, "i");
    s = s.split(/\s+/).filter(Boolean).map(m => {
      m = m.replace(/(er|ez|et)$/, "e").replace(/([bcdfgklmnprstvz])\1/g, "$1");
      // finales souvent muettes ou avalées ; on garde au moins 2 lettres (« épée » → « ep », pas « »)
      if (m.length > 2) { const r = m.replace(/[stdxzpe]+$/, ""); m = r.length >= 2 ? r : m.slice(0, 2); }
      return m;
    }).join(" ");
    return s.trim();
  }
  function distance(a, b) {
    const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }
  /* Clés d'une transcription : par mots, collée, et recalculée après collage (« À ne » → « âne ») */
  function cles(e) {
    const k = cle(e);
    return { k, mots: k.split(" ").filter(Boolean), kk: k.replace(/ /g, ""), kj: cle(e.replace(/[\s'’-]+/g, "")) };
  }
  /* Mots courts (clé de 3 lettres au plus) : on accepte une lettre en plus ou en moins à la fin
     (« Ah » pour âne, « Lis » pour lire), la reconnaissance vocale les rogne souvent. */
  function procheCourt(x, kc) {
    if (!x) return false;
    if (x === kc) return true;
    if (kc.startsWith(x) && kc.length - x.length <= 1) return true;
    if (x.startsWith(kc) && x.length - kc.length <= 1) return true;
    return false;
  }
  /* cible : texte attendu (avec muettes entre crochets) ; entendus : transcriptions proposées */
  function jugerLecture(cible, entendus, phrase) {
    // Clé de ce qui se lit, et clé du mot écrit en entier (« Elles chantent » : la reconnaissance écrit les muettes)
    const kcs = [...new Set([cle(sansMuettes(cible)), cle(brut(cible))].map(k => k.replace(/ /g, "")))];
    for (const kc of kcs) if (juger1(kc, entendus, phrase)) return true;
    return false;
  }
  function juger1(kc, entendus, phrase) {
    for (const e of entendus) {
      if (!e) continue;
      const c = cles(e); if (!c.kk) continue;
      if (phrase) {
        const tol = Math.max(2, Math.round(kc.length * 0.2));
        if (distance(c.kk, kc) <= tol || distance(c.kj, kc) <= tol) return true;
        continue;
      }
      if (c.kk === kc || c.kj === kc || c.mots.includes(kc)) return true;
      if (kc.length >= 4 && (distance(c.kk, kc) <= 1 || c.mots.some(m => distance(m, kc) <= 1))) return true;
      if (kc.length <= 3 && (procheCourt(c.kk, kc) || procheCourt(c.kj, kc) || c.mots.some(m => procheCourt(m, kc)))) return true;
    }
    return false;
  }
  /* Où en est la lecture ? mots : nombre de mots du texte déjà reconnus (dans l'ordre) ;
     debut : ce qui a été entendu est le début, encore incomplet, du texte attendu → Filou attend la suite. */
  function progressionLecture(cible, entendus) {
    const unites = sansMuettes(cible).split(/\s+/).filter(Boolean);
    const keys = unites.map(u => cle(u).replace(/ /g, ""));
    const kc = keys.join("");
    let mieux = { mots: 0, total: unites.length, debut: false };
    for (const e of [].concat(entendus)) {
      if (!e) continue;
      const kk = cle(e).replace(/ /g, ""); if (!kk) continue;
      const tol = n => n < 3 ? 0 : n < 6 ? 1 : Math.round(n * 0.25);
      let mots = 0, pref = "";
      for (let i = 0; i < keys.length; i++) {
        pref += keys[i];
        // le mot i n'est compté que s'il a été entendu presque en entier
        if (kk.length < pref.length - Math.floor(keys[i].length / 3)) break;
        if (distance(pref, kk.slice(0, pref.length)) <= tol(pref.length)) mots = i + 1;
      }
      const tolDebut = n => n < 5 ? 0 : n < 9 ? 1 : Math.round(n * 0.15);
      const debut = kk.length < kc.length * 0.9 && distance(kk, kc.slice(0, kk.length)) <= tolDebut(kk.length);
      if (mots > mieux.mots || (debut && !mieux.debut)) mieux = { mots: Math.max(mots, mieux.mots), total: unites.length, debut: debut || mieux.debut };
    }
    return mieux;
  }

  /* ---------- Sauvegardes d'avant la V4 ----------
     La ferme (c, g, ch, j, les) a pris sa place du livre, avant la montagne (z, pr, pl). maxOuvert est une position :
     on la convertit une seule fois (marque ordreLivre). Aucun niveau ouvert ne se referme ; étoiles, croquettes et
     accessoires sont rangés par nom et ne bougent pas.
     reprise : niveau à faire quand il en reste derrière maxOuvert (enfant arrêté dans la ferme ou la montagne). */
  function migrer(s) {
    if (s.ordreLivre) return s;
    const O = D.ORDRE_AVANT_V4, fait = id => ((s.niveaux || {})[id] || {}).etoiles > 0;
    const plusLoin = fin => Math.max(...O.slice(0, fin + 1).map(idx));   // le plus loin, dans l'ordre du livre
    const max = Math.max(0, Math.min(s.maxOuvert ?? O.indexOf("s"), O.length - 1));
    const r = { ...s, ordreLivre: true, reprise: null, maxOuvert: plusLoin(max) };
    if (max >= O.indexOf("z") && max <= O.indexOf("R5")) r.reprise = prochain(r, idx("c") - 1);
    else if (fait(N[r.maxOuvert].id) && r.maxOuvert + 1 < N.length) r.maxOuvert++;   // version précédente finie : la suite s'ouvre
    if (s.plafond && O.includes(s.plafond)) {
      const loin = plusLoin(Math.min(max, O.indexOf(s.plafond)));
      if (loin > idx(s.plafond)) { r.plafond = N[loin].id; if (s.plafondVu === s.plafond) r.plafondVu = r.plafond; }
    }
    r.collectionsVues = (s.collectionsVues || [1]).map(m => m === 4 ? 5 : m === 5 ? 4 : m);   // mondes 4 et 5 échangés
    return r;
  }
  /* Premier niveau pas encore réussi après la position i, s'il est avant maxOuvert ; sinon null */
  function prochain(etat, i) {
    const n = N.slice(0, etat.maxOuvert).find((x, k) => k > i && !((etat.niveaux || {})[x.id] || {}).etoiles);
    return n ? n.id : null;
  }
  /* Niveau i réussi pendant le rattrapage : passe au suivant pas encore réussi ; à la fin du rattrapage,
     si le plus loin ouvert est déjà réussi, la suite s'ouvre. Renvoie la position du niveau à jouer. */
  function rattraper(etat, i) {
    etat.reprise = prochain(etat, i);
    if (etat.reprise) return idx(etat.reprise);
    const dernier = (etat.niveaux || {})[N[etat.maxOuvert].id];
    if (dernier && dernier.etoiles > 0 && etat.maxOuvert + 1 < N.length) etat.maxOuvert++;
    return etat.maxOuvert;
  }

  /* ---------- Score ---------- */
  function etoiles(points, total) {
    const r = total ? points / total : 0;
    return r >= 0.9 ? 3 : r >= 0.7 ? 2 : r >= 0.5 ? 1 : 0;
  }

  return {
    NIVEAUX: N, idx, niveauMot, niveauTexte, motsDe, sansMuettes, brut, contient, lettresConnues,
    voyellesConnues, consonnesConnues, groupesConnus, MOTS, MOTS_VOIX, PHRASES, TROUS, DICTEE, genererNiveau,
    genererDefi, graine, melange, pioche, cle, distance, jugerLecture, progressionLecture, etoiles, NOM_VOYELLE,
    VOYELLES, VOYELLES_SYLLABE, VOYELLES_COMPLEXES, CONSONNES, GROUPES, PAIRES, positionPaire, positionSuite, toutesSyllabes,
    decouper, syllabesConnues, niveauDe, migrer, rattraper,
  };
})();

if (typeof module !== "undefined") module.exports = FILOU_MOTEUR;
